// The Coin login API. Runs on Cloudflare Workers with a D1 database.
// Username and password only. There is no email, so there is no password reset.
//
// Routes (all JSON):
//   POST /api/register  { username, password }  -> { token, user }
//   POST /api/login     { username, password }  -> { token, user }
//   POST /api/logout    (Authorization: Bearer <token>)
//   GET  /api/me        (Authorization: Bearer <token>)  -> { user }
//   GET  /api/health
//
// The front end lives on github.io and this Worker on workers.dev, which browsers
// treat as different sites and block cookies between. So login hands back a token
// and the front end sends it in an Authorization header instead.

// Easy knobs. Change these to change the rules.
const RULES = {
  usernameMin: 3,
  usernameMax: 20,
  usernamePattern: /^[A-Za-z0-9_]+(?: [A-Za-z0-9_]+)*$/,   // letters, numbers, underscores, and single spaces between words
  passwordMin: 8,
  passwordMax: 128,
  sessionDays: 30,
  pbkdf2Iterations: 100000, // about the most Workers allows for PBKDF2 (check current limits)
};

// Which websites may call this API from a browser.
const ALLOWED_ORIGINS = [
  'https://matticushtml.github.io',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
];

const BAD_LOGIN = 'Wrong username or password.';
const DUMMY_SALT = new Uint8Array(16);
const enc = new TextEncoder();
const now = () => Math.floor(Date.now() / 1000);

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export default {
  async fetch(request, env) {
    const cors = corsHeaders(request.headers.get('Origin'));
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    let response;
    try {
      response = await route(request, env);
    } catch (err) {
      if (err instanceof HttpError) {
        response = json({ error: err.message }, err.status);
      } else {
        console.error('Unhandled error:', err && err.message);   // never log request bodies, they hold passwords
        response = json({ error: 'Something went wrong. Try again.' }, 500);
      }
    }
    for (const [name, value] of Object.entries(cors)) response.headers.set(name, value);
    return response;
  },
};

async function route(request, env) {
  const path = new URL(request.url).pathname.replace(/\/+$/, '') || '/';
  const method = request.method;
  if (path === '/api/health' && method === 'GET') return json({ ok: true });
  if (path === '/api/register' && method === 'POST') return register(request, env);
  if (path === '/api/login' && method === 'POST') return login(request, env);
  if (path === '/api/logout' && method === 'POST') return logout(request, env);
  if (path === '/api/me' && method === 'GET') return me(request, env);
  throw new HttpError(404, 'Not found.');
}

// ---------- handlers ----------

async function register(request, env) {
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  if (await tooMany(env.DB, 'reg:' + ip, 5, 3600)) {
    throw new HttpError(429, 'Too many new accounts from this network. Try again later.');
  }
  const body = await readJson(request);
  const username = cleanUsername(body.username);
  const password = cleanPassword(body.password);
  await noteAttempt(env.DB, 'reg:' + ip, 3600);

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await derive(password, salt, RULES.pbkdf2Iterations);
  let userId;
  try {
    const result = await env.DB
      .prepare('INSERT INTO users (username, username_key, pass_hash, pass_salt, pass_iter, created_at) VALUES (?, ?, ?, ?, ?, ?)')
      .bind(username, username.toLowerCase(), toB64(hash), toB64(salt), RULES.pbkdf2Iterations, now())
      .run();
    userId = result.meta.last_row_id;
  } catch (err) {
    if (/UNIQUE/i.test(String(err && err.message))) throw new HttpError(409, 'That username is taken.');
    throw err;
  }
  const token = await startSession(env.DB, userId);
  return json({ token, user: { id: userId, username, role: 'player' } }, 201);
}

async function login(request, env) {
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const body = await readJson(request);
  const username = typeof body.username === 'string' ? body.username.trim() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  if (!username || !password || password.length > RULES.passwordMax) throw new HttpError(401, BAD_LOGIN);

  // Five wrong tries for one username, or thirty from one network, pauses logins for 15 minutes.
  // Side effect: someone can pause a username they do not own. Fine for a small arcade.
  const key = username.toLowerCase().slice(0, 40);
  if ((await tooMany(env.DB, 'user:' + key, 5, 900)) || (await tooMany(env.DB, 'ip:' + ip, 30, 900))) {
    throw new HttpError(429, 'Too many tries. Wait 15 minutes and try again.');
  }

  const row = await env.DB
    .prepare('SELECT id, username, role, pass_hash, pass_salt, pass_iter FROM users WHERE username_key = ?')
    .bind(key)
    .first();

  // Always do the slow hash, even for a name that does not exist, so timing does not reveal which names are taken.
  const hash = await derive(
    password,
    row ? fromB64(row.pass_salt) : DUMMY_SALT,
    row ? row.pass_iter : RULES.pbkdf2Iterations,
  );
  if (!row || !same(hash, fromB64(row.pass_hash))) {
    await noteAttempt(env.DB, 'user:' + key, 900);
    await noteAttempt(env.DB, 'ip:' + ip, 900);
    throw new HttpError(401, BAD_LOGIN);
  }

  await clearAttempts(env.DB, 'user:' + key);
  const token = await startSession(env.DB, row.id);
  return json({ token, user: { id: row.id, username: row.username, role: row.role } });
}

async function logout(request, env) {
  const token = bearer(request);
  if (token) {
    await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(await sha256Hex(token)).run();
  }
  return json({ ok: true });
}

async function me(request, env) {
  const user = await userFromRequest(request, env);
  if (!user) throw new HttpError(401, 'Not logged in.');
  return json({ user });
}

// ---------- sessions ----------

async function startSession(db, userId) {
  const token = toB64Url(crypto.getRandomValues(new Uint8Array(32)));
  const t = now();
  await db
    .prepare('INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)')
    .bind(await sha256Hex(token), userId, t, t + RULES.sessionDays * 86400)
    .run();
  if (Math.random() < 0.05) await db.prepare('DELETE FROM sessions WHERE expires_at < ?').bind(t).run();
  return token;
}

function bearer(request) {
  const match = /^Bearer ([A-Za-z0-9_-]{20,64})$/.exec(request.headers.get('Authorization') || '');
  return match ? match[1] : null;
}

async function userFromRequest(request, env) {
  const token = bearer(request);
  if (!token) return null;
  const row = await env.DB
    .prepare('SELECT u.id AS id, u.username AS username, u.role AS role FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?')
    .bind(await sha256Hex(token), now())
    .first();
  return row || null;
}

// Start any admin-only route with this. The role comes from the database, never from the browser.
// There are no admin routes yet.
async function requireAdmin(request, env) {
  const user = await userFromRequest(request, env);
  if (!user || user.role !== 'admin') throw new HttpError(403, 'Admins only.');
  return user;
}

// ---------- slowing down guessing ----------

async function tooMany(db, key, max, windowSecs) {
  const row = await db.prepare('SELECT fails, window_start FROM attempts WHERE key = ?').bind(key).first();
  return !!row && now() - row.window_start <= windowSecs && row.fails >= max;
}

async function noteAttempt(db, key, windowSecs) {
  const t = now();
  await db
    .prepare(
      `INSERT INTO attempts (key, fails, window_start) VALUES (?1, 1, ?2)
       ON CONFLICT(key) DO UPDATE SET
         fails = CASE WHEN ?2 - window_start > ?3 THEN 1 ELSE fails + 1 END,
         window_start = CASE WHEN ?2 - window_start > ?3 THEN ?2 ELSE window_start END`,
    )
    .bind(key, t, windowSecs)
    .run();
  if (Math.random() < 0.02) await db.prepare('DELETE FROM attempts WHERE window_start < ?').bind(t - 86400).run();
}

async function clearAttempts(db, key) {
  await db.prepare('DELETE FROM attempts WHERE key = ?').bind(key).run();
}

// ---------- input checks ----------

function cleanUsername(value) {
  const name = typeof value === 'string' ? value.trim() : '';
  if (name.length < RULES.usernameMin || name.length > RULES.usernameMax || !RULES.usernamePattern.test(name)) {
    throw new HttpError(400, `Username must be ${RULES.usernameMin} to ${RULES.usernameMax} characters: letters, numbers, underscores and single spaces.`);
  }
  return name;
}

function cleanPassword(value) {
  if (typeof value !== 'string' || value.length < RULES.passwordMin) {
    throw new HttpError(400, `Password must be at least ${RULES.passwordMin} characters.`);
  }
  if (value.length > RULES.passwordMax) {
    throw new HttpError(400, `Password can be at most ${RULES.passwordMax} characters.`);
  }
  return value;
}

async function readJson(request) {
  if (Number(request.headers.get('Content-Length') || 0) > 2048) throw new HttpError(413, 'Request too large.');
  const text = await request.text();
  if (text.length > 2048) throw new HttpError(413, 'Request too large.');
  try {
    const body = JSON.parse(text);
    if (body && typeof body === 'object') return body;
  } catch {
    // falls through to the error below
  }
  throw new HttpError(400, 'Send JSON.');
}

// ---------- crypto helpers ----------

async function derive(password, salt, iterations) {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, key, 256);
  return new Uint8Array(bits);
}

async function sha256Hex(text) {
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(text)));
  return Array.from(digest, (b) => b.toString(16).padStart(2, '0')).join('');
}

function same(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

const toB64 = (bytes) => btoa(String.fromCharCode(...bytes));
const fromB64 = (text) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
const toB64Url = (bytes) => toB64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

// ---------- responses ----------

function corsHeaders(origin) {
  const headers = { Vary: 'Origin' };
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Authorization, Content-Type';
    headers['Access-Control-Max-Age'] = '86400';
  }
  return headers;
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
