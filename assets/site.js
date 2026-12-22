// Shared by every page: links, the header, the tags and the login.

import { SITE_NAME, SITE_LOGO, SITE_ICON, DOWNLOAD_BASE_URL } from './config.js';
import { TAGS } from './library.js';
import { initAccount } from './account.js';

// The site root, worked out from where this script was loaded. That keeps every
// link relative, so it works under /The-Coin/ on GitHub Pages and on localhost.
const ROOT = new URL('../', import.meta.url);
export const fromRoot = (path) => new URL(path, ROOT).href;

export const $ = (id) => document.getElementById(id);

export function esc(text) {
  return String(text ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function setTitle(text) {
  document.title = text ? `${text} | ${SITE_NAME}` : SITE_NAME;
}

// The logo picture, or the name in plain letters if there is no picture or it fails to load.
export function fillLogo(el) {
  const asText = () => {
    el.textContent = SITE_NAME;
    el.classList.add('logo--text');
  };
  if (!SITE_LOGO) return asText();
  const img = new Image();
  img.alt = SITE_NAME;
  img.width = 1100;
  img.height = 531;
  img.addEventListener('error', asText);
  img.src = fromRoot(SITE_LOGO);
  el.replaceChildren(img);
}

export function initSite() {
  const icon = document.createElement('link');
  icon.rel = 'icon';
  icon.href = fromRoot(SITE_ICON);
  document.head.append(icon);
  document.querySelectorAll('[data-logo]').forEach(fillLogo);
  document.querySelectorAll('[data-home]').forEach((a) => { a.href = fromRoot(''); });
  initAccount();
}

// ---------- links ----------

const isRead = (item) => item.tags.includes('read');

// Where a tile goes: a read, a game page, or straight into a browser game.
export function pageURL(item) {
  if (isRead(item)) return fromRoot('read/?i=' + encodeURIComponent(item.id));
  if (item.about) return fromRoot('game/?g=' + encodeURIComponent(item.id));
  return fromRoot(item.play);
}

// What the button for an entry says.
export function actionText(item) {
  if (isRead(item)) return 'Read it';
  if (!item.about) return 'Play now';
  return 'See the game';
}

export const homeURL = (tag) => fromRoot('') + (tag ? '#' + tag : '');

// Full link to a file in the download bucket. Paths that start with assets/ are in the site itself.
export function fileURL(path) {
  if (path.startsWith('assets/')) return fromRoot(path);
  return DOWNLOAD_BASE_URL.replace(/\/$/, '') + '/' + path;
}
export const isPlaceholder = (url) => url.includes('REPLACE-ME');

// ---------- tags ----------

const TAG_ICONS = {
  browser: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9.5h18"/>',
  pc: '<path d="M12 4v11M7.5 11 12 15.5 16.5 11M5 20h14"/>',
  mobile: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  soon: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2.5"/>',
  read: '<path d="M5 4h14v16H5zM8.5 8.5h7M8.5 12h7M8.5 15.5h4"/>',
};

export function tagsHTML(item) {
  return TAGS.filter((t) => item.tags.includes(t.id))
    .map((t) => `<span class="tag tag--${t.id}"><svg viewBox="0 0 24 24" aria-hidden="true">${TAG_ICONS[t.id] || ''}</svg>${esc(t.label)}</span>`)
    .join('');
}
