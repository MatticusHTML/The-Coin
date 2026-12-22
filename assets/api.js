// Talks to the login Worker and remembers who is logged in on this device.
// Every game can import currentUser() and authToken() from here, so there is one login for the whole site.

import { API_URL } from './config.js';

const STORE_KEY = 'coin.session';

export const accountsLive = () => API_URL !== '';

function read() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY));
  } catch {
    return null;
  }
}

function write(session) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(session));
  } catch {
    // Private browsing can block storage. Login still works until the page closes.
  }
}

function clear() {
  try {
    localStorage.removeItem(STORE_KEY);
  } catch {
    // nothing to clear
  }
}

// The role here only decides what the page shows. Anything an admin can do must be checked
// again in the Worker, because anyone can edit what is stored in their own browser.
export function currentUser() {
  const session = read();
  return session && session.username ? { username: session.username, role: session.role || 'player' } : null;
}

export function authToken() {
  const session = read();
  return session ? session.token : null;
}

async function call(path, { method = 'GET', body, token } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = 'Bearer ' + token;
  let response;
  try {
    response = await fetch(API_URL + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw new Error("Can't reach the login server. Check your connection and try again.");
  }
  let data = {};
  try {
    data = await response.json();
  } catch {
    // the server sent no JSON
  }
  if (!response.ok) {
    const error = new Error(data.error || 'Something went wrong. Try again.');
    error.status = response.status;
    throw error;
  }
  return data;
}

export async function register(username, password) {
  const data = await call('/api/register', { method: 'POST', body: { username, password } });
  write({ token: data.token, username: data.user.username, role: data.user.role });
  return data.user;
}

export async function login(username, password) {
  const data = await call('/api/login', { method: 'POST', body: { username, password } });
  write({ token: data.token, username: data.user.username, role: data.user.role });
  return data.user;
}

export async function logout() {
  const token = authToken();
  clear();
  if (token) {
    try {
      await call('/api/logout', { method: 'POST', token });
    } catch {
      // Already logged out on this device. The old token expires on its own.
    }
  }
}

// Checks the saved login is still good. Returns the user, or null if it expired.
export async function checkSession() {
  const token = authToken();
  if (!token) return null;
  try {
    const data = await call('/api/me', { token });
    write({ token, username: data.user.username, role: data.user.role });
    return data.user;
  } catch (error) {
    if (error.status === 401) {
      clear();
      return null;
    }
    return currentUser();   // offline or server down: keep showing the saved name
  }
}
