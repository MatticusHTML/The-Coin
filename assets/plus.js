// Builds the Coin + list page from downloads.js: one tab per category.

import { CATEGORIES, DOWNLOADS } from './downloads.js';
import { $, esc, fromRoot, initHeader, setTitle } from './plus-common.js';

initHeader();
setTitle('');
$('kicker').textContent = '// games and good reads';

// A game goes to its game page, everything else to an informational page.
function pageURL(item) {
  const page = item.category === 'info' ? 'plus/info/?i=' : 'plus/game/?g=';
  return fromRoot(page) + encodeURIComponent(item.id);
}

function tile(item, index) {
  const live = !item.soon;
  const el = document.createElement(live ? 'a' : 'div');
  el.className = live ? 'tile tile--plus' : 'tile tile--plus tile--soon';
  el.style.setProperty('--stagger', index * 0.06 + 's');
  if (live) el.href = pageURL(item);

  if (!live) {
    el.innerHTML = `
      <div class="tile-top"><span class="slot-chip">[${esc(item.slot)}]</span></div>
      <div class="tile-art tile-art--empty" aria-hidden="true">?</div>
      <div class="tile-tag">Empty slot</div>
      <h2 class="tile-title">Coming soon</h2>
      <p class="tile-desc">The next one lands here.</p>`;
    return el;
  }

  const chip = item.chip || 'v' + item.version;
  const tag2 = item.tag2 || item.platform;
  const foot = item.foot || item.engine;
  const cta = item.cta || 'See it';
  el.innerHTML = `
    <div class="tile-top">
      <span class="slot-chip">[${esc(item.slot)}]</span>
      <span class="version-chip">${esc(chip)}</span>
    </div>
    <img class="tile-art" src="${esc(fromRoot(item.tile))}" alt="" loading="lazy">
    <div class="tile-tag">${esc(item.kind)}<span class="sep">/</span>${esc(tag2)}</div>
    <h2 class="tile-title">${esc(item.title)}</h2>
    <p class="tile-desc">${esc(item.tagline)}</p>
    <div class="tile-meta"><span>${esc(foot)}</span><span class="go">${esc(cta)} &rarr;</span></div>`;
  return el;
}

const grid = $('grid');
const tabs = $('tabs');

// ---------- tabs ----------

function currentCategory() {
  const id = window.location.hash.replace('#', '');
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];
}

function inCategory(cat) {
  return DOWNLOADS.filter((d) => d.category === cat.id);
}

function buildTabs() {
  tabs.innerHTML = CATEGORIES.map((c) => {
    const n = inCategory(c).filter((d) => !d.soon).length;
    return `<a class="tab" role="tab" id="tab-${esc(c.id)}" href="#${esc(c.id)}" aria-controls="grid">${esc(c.label)} <span class="tab-count">${n}</span></a>`;
  }).join('');
}

function render() {
  const cat = currentCategory();
  tabs.querySelectorAll('.tab').forEach((t) => t.setAttribute('aria-selected', String(t.id === 'tab-' + cat.id)));
  grid.setAttribute('aria-labelledby', 'tab-' + cat.id);
  $('rackLabel').textContent = cat.heading;

  const items = inCategory(cat);
  grid.replaceChildren(...items.map((d, i) => tile(d, i)));
  if (!items.length) grid.innerHTML = `<p class="rack-label">${esc(cat.empty)}</p>`;

  // A picture that fails to load should not leave a broken-image icon.
  grid.querySelectorAll('img.tile-art').forEach((img) => {
    img.addEventListener('error', () => img.classList.add('tile-art--missing'));
  });

  const live = items.filter((d) => !d.soon).length;
  $('count').textContent = `${live} ${live === 1 ? cat.noun[0] : cat.noun[1]}`;
}

buildTabs();
render();
window.addEventListener('hashchange', render);
