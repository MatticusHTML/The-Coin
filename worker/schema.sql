-- Tables for The Coin login. Safe to run more than once.

CREATE TABLE IF NOT EXISTS users (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  username      TEXT    NOT NULL,            -- as typed, used for display
  username_key  TEXT    NOT NULL UNIQUE,     -- lowercase copy, so "Bob" and "bob" are the same name
  pass_hash     TEXT    NOT NULL,            -- PBKDF2 result, base64. The password itself is never stored.
  pass_salt     TEXT    NOT NULL,            -- random per user, base64
  pass_iter     INTEGER NOT NULL,            -- iteration count used, so it can be raised later
  created_at    INTEGER NOT NULL,            -- unix seconds
  role          TEXT    NOT NULL DEFAULT 'player'   -- 'player' or 'admin'. Only ever changed by hand in the database.
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash  TEXT    PRIMARY KEY,           -- SHA-256 of the login token, so a database leak does not leak live logins
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at  INTEGER NOT NULL,
  expires_at  INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);

-- Counts recent failed logins and new accounts per username or network, to slow down guessing.
CREATE TABLE IF NOT EXISTS attempts (
  key           TEXT    PRIMARY KEY,         -- like "user:bob", "ip:1.2.3.4" or "reg:1.2.3.4"
  fails         INTEGER NOT NULL,
  window_start  INTEGER NOT NULL
);
