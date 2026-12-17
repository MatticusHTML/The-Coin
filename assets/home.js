// Builds the home screen from config.js and games.js.

import { SITE_NAME, TAGLINE, PLUS_NAME, PLUS_BUTTON_IMAGE } from './config.js';
import { GAMES } from './games.js';
import { coinURL } from './coin.js';
import { mountJar } from './jar.js';
import { initAccount } from './account.js';

const ICONS = {
  free: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-1.5"/></svg>',
  account: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>',
  locked: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
};

const ACCESS_TEXT = {
  free: 'Free play',
  account: 'Account',
  locked: 'Locked',
};

const ACCESS_HINT = {
  free: 'Free play, no login needed',
  account: 'Needs an account',
  locked: 'Not released yet',
};

const $ = (id) => document.getElementById(id);

// ---------- site name, header, favicon ----------

document.title = SITE_NAME;
$('siteName').textContent = SITE_NAME;
$('kicker').textContent = '// ' + TAGLINE;
$('siteCoin').src = coinURL({ emblem: 'site' });
$('favicon').href = coinURL({ emblem: 'site' });

// The button to the downloadable-games section. Its text comes from config.js.
$('plusName').innerHTML = PLUS_NAME.replace(/\+$/, '<span class="plus-sign">+</span>');
$('plusImg').src = PLUS_BUTTON_IMAGE || coinURL({ emblem: 'plus' });

// ---------- tiles ----------

function tile(game, index) {
  const live = !game.soon;
  const el = document.createElement(live ? 'a' : 'div');
  el.className = live ? 'tile' : 'tile tile--soon';
  el.id = game.id.toLowerCase();
  el.style.setProperty('--stagger', index * 0.06 + 's');
  if (live) el.href = game.href;

  const access = live ? game.access : 'locked';
  const kind = live ? game.kind : 'Empty slot';
  const title = live ? game.title : 'Coming soon';
  const blurb = live ? game.blurb : 'A new coin drops here.';
  const coin = coinURL({ emblem: live ? game.emblem : 'locked', label: live ? game.id : '' });

  el.innerHTML = `
    <div class="tile-top">
      <span class="slot-chip">[${game.id}]</span>
      <span class="access access--${access}" role="img" aria-label="${ACCESS_HINT[access]}" title="${ACCESS_HINT[access]}">${ICONS[access]}</span>
    </div>
    <div class="coin-stage"><img class="coin" src="${coin}" alt="" width="104" height="104"></div>
    <div class="tile-tag">${kind}<span class="sep">/</span>${ACCESS_TEXT[access]}</div>
    <h2 class="tile-title">${title}</h2>
    <p class="tile-desc">${blurb}</p>
    <div class="tile-meta"><span>${live ? game.meta : 'Locked'}</span>${live ? '<span class="go">Play &rarr;</span>' : ''}</div>`;
  return el;
}

const grid = $('grid');
GAMES.forEach((game, i) => grid.appendChild(tile(game, i)));

const live = GAMES.filter((g) => !g.soon);
$('count').textContent = `${live.length} ${live.length === 1 ? 'coin' : 'coins'} loaded`;
$('jarCount').textContent = `${live.length} in the jar`;

// ---------- the jar ----------

const jar = mountJar(
  $('jar'),
  live.map((g) => ({ id: g.id, href: g.href, img: coinURL({ emblem: g.emblem, label: g.id }) })),
  (coin) => { window.location.href = coin.href; },
);

$('shake').addEventListener('click', async () => {
  await jar.enableTilt();
  jar.shake();
});

// ---------- accounts (login and create account) ----------

initAccount();
