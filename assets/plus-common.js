// Shared bits for the two Coin + pages (the list and a game page).

import { SITE_NAME, PLUS_NAME, DOWNLOAD_BASE_URL } from './config.js';
import { coinURL } from './coin.js';

// The site root, worked out from where this script was loaded. That keeps every
// link relative, so it works under /The-Coin/ on GitHub Pages and on localhost.
const ROOT = new URL('../', import.meta.url);
export const fromRoot = (path) => new URL(path, ROOT).href;

export const $ = (id) => document.getElementById(id);

export function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// "The Coin +" with the plus picked out in color.
export function plusNameHTML() {
  return esc(SITE_NAME) + ' <span class="plus-sign">+</span>';
}

export function initHeader() {
  $('siteCoin').src = coinURL({ emblem: 'site' });
  $('favicon').href = coinURL({ emblem: 'site' });
  $('siteName').innerHTML = plusNameHTML();
  $('backLink').href = fromRoot('');
  $('backLabel').textContent = SITE_NAME;
}

export function setTitle(text) {
  document.title = text ? `${text} | ${PLUS_NAME}` : PLUS_NAME;
}

// Full link to a file in the download bucket, and whether the bucket address is still
// the placeholder (see DOWNLOAD_BASE_URL in config.js).
export function fileURL(path) {
  return DOWNLOAD_BASE_URL.replace(/\/$/, '') + '/' + path;
}
export function downloadURL(game) {
  return fileURL(game.file);
}
export function isPlaceholder(url) {
  return url.includes('REPLACE-ME');
}

// The list page address for a tab, like plus/#info. Detail pages link back to it.
export function listURL(categoryId) {
  return fromRoot('plus/') + (categoryId ? '#' + categoryId : '');
}
