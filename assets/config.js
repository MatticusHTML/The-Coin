// The one place to rename the site. Everything on the home screen reads these.
// (The <title> in index.html is only a fallback until this file loads.)
export const SITE_NAME = 'The Coin';
export const TAGLINE = 'insert coin';

// Where the login Worker lives. Paste the live address into LIVE_API_URL after the
// Worker is deployed, with no slash at the end. While it is empty, the live site
// shows "accounts are not on yet" instead of a broken form.
// On localhost it talks to the local Worker started with: npm run api
const LIVE_API_URL = 'https://the-coin-api.matticus-ai.workers.dev';
const onLocalhost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
export const API_URL = onLocalhost ? 'http://localhost:8787' : LIVE_API_URL;
