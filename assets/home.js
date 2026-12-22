// Builds the home page from config.js and library.js.

import { TAGLINE, SITE_COIN, SHOW_JAR } from './config.js';
import { TAGS, LIBRARY } from './library.js';
import { $, esc, fromRoot, fileURL, initSite, setTitle, pageURL, actionText, tagsHTML } from './site.js';

initSite();
setTitle('');
$('tagline').textContent = TAGLINE;

const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

// ---------- mini teaser: rest the mouse on a game and it plays over the picture ----------

const PREVIEW_DELAY = 1000;   // how long the mouse has to rest, in milliseconds

function addPreview(el, src) {
  const art = el.querySelector('.card-art');
  let timer = 0;
  let box = null;

  function start() {
    box = document.createElement('span');
    box.className = 'preview';
    box.innerHTML = '<video muted loop playsinline disablepictureinpicture tabindex="-1" aria-hidden="true"></video><span class="preview-note">Click for the full 1080p teaser</span>';
    const mine = box;
    const video = box.firstElementChild;
    video.muted = true;       // browsers only let silent videos start by themselves
    video.addEventListener('playing', () => mine.classList.add('is-on'), { once: true });
    video.src = src;          // nothing is downloaded before this point
    art.append(box);
    video.play().catch(() => {});
  }
  function stop() {
    clearTimeout(timer);
    if (!box) return;
    const video = box.firstElementChild;
    video.pause();
    video.removeAttribute('src');
    video.load();             // stops the download too
    box.remove();
    box = null;
  }

  el.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse' || calm.matches) return;   // a finger just opens the page
    stop();
    timer = setTimeout(start, PREVIEW_DELAY);
  });
  el.addEventListener('pointerleave', stop);
  window.addEventListener('pagehide', stop);
}

// ---------- the list, with filter buttons ----------

function card(item) {
  const el = document.createElement('a');
  el.className = 'card';
  el.href = pageURL(item);
  el.innerHTML = `
    <span class="card-art"><img src="${esc(fromRoot(item.tile))}" alt="" width="1280" height="720" loading="lazy"></span>
    <span class="tags">${tagsHTML(item)}</span>
    <h3 class="card-title">${esc(item.title)}</h3>
    <p class="card-line">${esc(item.tagline)}</p>
    <p class="card-foot"><span>${esc(item.kind)}${item.version ? ', v' + esc(item.version) : ''}</span><span class="card-go">${esc(actionText(item))}</span></p>`;
  el.querySelector('img').addEventListener('error', (e) => { e.target.style.visibility = 'hidden'; });
  if (item.video && item.video.mini) addPreview(el, fileURL(item.video.mini));
  return el;
}

const count = (id) => LIBRARY.filter((item) => item.tags.includes(id)).length;
const filters = [{ id: '', filter: 'Everything' }, ...TAGS.filter((t) => count(t.id))];

function currentFilter() {
  const id = window.location.hash.slice(1);
  return filters.some((f) => f.id === id) ? id : '';
}

$('filters').innerHTML = filters.map((f) => `
  <a class="filter" href="#${f.id || 'all'}" data-id="${f.id}">${esc(f.filter)} <span class="filter-n">${f.id ? count(f.id) : LIBRARY.length}</span></a>`).join('');

function render() {
  const id = currentFilter();
  $('filters').querySelectorAll('.filter').forEach((a) => {
    if (a.dataset.id === id) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
  $('grid').replaceChildren(...LIBRARY.filter((item) => !id || item.tags.includes(id)).map(card));
}
render();
window.addEventListener('hashchange', render);

// ---------- flip the coin: it lands on a random game ----------

const games = LIBRARY.filter((item) => !item.tags.includes('read'));
const coin = $('coin');
let turns = 0;      // half turns so far. Odd = the game side is showing.
let lastPick = null;

$('coinFront').src = fromRoot(SITE_COIN);
games.forEach((g) => { new Image().src = fromRoot(g.tile); });   // ready before the first flip

function flip() {
  if (coin.classList.contains('is-flying')) return;
  const others = games.filter((g) => g !== lastPick);
  const pool = others.length ? others : games;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  lastPick = pick;

  // From the front: 5 half turns. From a game: 6, so a game side always lands up.
  turns += turns % 2 ? 6 : 5;
  const settle = () => {
    coin.classList.remove('is-flying');
    const go = $('flipGo');
    go.href = pageURL(pick);
    go.textContent = `${pick.about ? 'See' : 'Play'} ${pick.title}`;
    $('flipIdle').hidden = true;
    $('flipResult').hidden = false;
  };
  const showPick = () => { $('coinBack').style.backgroundImage = `url("${fromRoot(pick.tile)}")`; };

  coin.style.setProperty('--turn', turns * 180 + 'deg');
  if (calm.matches) {
    showPick();
    settle();
    return;
  }
  coin.classList.add('is-flying');
  setTimeout(showPick, 350);     // swap the picture while the coin is a blur
  setTimeout(settle, 1300);
}
coin.addEventListener('click', flip);
$('flipAgain').addEventListener('click', flip);

// ---------- the coin jar (hidden for now, see SHOW_JAR in config.js) ----------

if (SHOW_JAR) {
  const [{ mountJar }, { coinURL }] = await Promise.all([import('./jar.js'), import('./coin.js')]);
  $('jarPanel').hidden = false;
  const jar = mountJar(
    $('jar'),
    games.map((g) => ({ id: g.id, href: pageURL(g), img: coinURL({ emblem: g.emblem || 'site' }) })),
    (c) => { window.location.href = c.href; },
  );
  $('shake').addEventListener('click', async () => {
    await jar.enableTilt();
    jar.shake();
  });
}
