// The one place to rename the site. Every page reads these.
// (The <title> in each .html file is only a fallback until this file loads.)
export const SITE_NAME = 'The Coin';
export const TAGLINE = "Games I made. Play them here, or grab them for your PC or phone.";

// The logo at the top of every page. The name is drawn INTO the picture, so if SITE_NAME
// changes, make a new logo or set this to '' to show the name as plain text instead.
export const SITE_LOGO = 'assets/brand/logo.webp';

// The big coin people flip on the home page, and the small tab icon.
export const SITE_COIN = 'assets/brand/coin.webp';
export const SITE_ICON = 'assets/brand/icon.png';

// The coin jar toy. It is hidden for now, not gone. Set this to true to bring it back.
export const SHOW_JAR = false;

// The heads-up on the Create account pop-up. Change the words here and nowhere else.
export const PASSWORD_NOTICE = "I will see your passwords due to the low security need of this website, so don't do a password you share with your bank or something!";
export const PASSWORD_NOTICE_IMAGE = 'assets/brand/password-notice.webp';

// Where the login Worker lives, with no slash at the end. If it is empty, the live site
// shows "accounts are not on yet" instead of a broken form.
// On localhost it talks to the local Worker started with: npm run api
const LIVE_API_URL = 'https://the-coin-api.matticus-ai.workers.dev';
const onLocalhost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
export const API_URL = onLocalhost ? 'http://localhost:8787' : LIVE_API_URL;

// Where the downloadable files, audio samples and videos are hosted: the public address of
// the Cloudflare R2 bucket "the-coin", with no slash at the end. Entries in
// assets/library.js have paths that are added to this. If this ever contains REPLACE-ME
// again, download buttons and audio players show as "not live yet" instead of leading to a
// broken link.
export const DOWNLOAD_BASE_URL = 'https://pub-2caeeac27e8d473d963fe758c3948aaf.r2.dev';
