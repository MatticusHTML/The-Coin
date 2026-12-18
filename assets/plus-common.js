// Shared bits for the two Coin + pages (the list and a game page).

import { SITE_NAME, PLUS_NAME, DOWNLOAD_BASE_URL, PLUS_BANNER_IMAGE } from './config.js';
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
  const coin = coinURL({ emblem: 'site' });
  $('favicon').href = coin;

  // The page heading: the banner picture (its alt text is the heading's name), or, if there
  // is no picture or it fails to load, the coin and title drawn in code.
  const title = $('siteName');
  const fallback = () => {
    title.innerHTML = `<span class="plus-fallback"><img class="site-coin" src="${coin}" alt="" width="64" height="64"><span class="wordmark">${plusNameHTML()}</span></span>`;
  };
  if (!PLUS_BANNER_IMAGE) {
    fallback();
  } else {
    const img = new Image();
    img.className = 'plus-banner';
    img.width = 1280;
    img.height = 320;
    img.alt = PLUS_NAME;
    img.addEventListener('error', fallback);
    img.src = fromRoot(PLUS_BANNER_IMAGE);
    title.replaceChildren(img);
  }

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
