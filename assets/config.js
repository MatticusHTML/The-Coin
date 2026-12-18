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

// The downloadable-games section ("The Coin +"). Its name is built from SITE_NAME,
// so renaming the site renames this too.
export const PLUS_NAME = SITE_NAME + ' +';

// The picture on the big home page button for it. Leave empty to use the coin drawn in
// code (assets/coin.js). `python tools/gen_plus_button.py` makes a generated picture and
// fills this in for you, with a path like 'assets/plus/button.webp'.
export const PLUS_BUTTON_IMAGE = 'assets/plus/button.webp';

// The banner picture at the top of every Coin + page (it has the title lettering drawn into
// it, so remaking it is needed if SITE_NAME changes). Leave empty, or let the file go
// missing, and the pages show the coin and title drawn in code instead.
// `python tools/gen_plus_banner.py` makes the picture and fills this in.
export const PLUS_BANNER_IMAGE = 'assets/plus/banner.webp';

// Where the downloadable files and audio samples on The Coin + are hosted: the public
// address of the Cloudflare R2 bucket "the-coin", with no slash at the end. Each entry in
// assets/downloads.js has paths that are added to this. If this ever contains
// REPLACE-ME again, download buttons and audio players show as "not live yet"
// instead of leading to a broken link.
export const DOWNLOAD_BASE_URL = 'https://pub-2caeeac27e8d473d963fe758c3948aaf.r2.dev';
