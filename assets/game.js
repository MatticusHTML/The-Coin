// Builds one game page from library.js. Which game comes from the link: ?g=the-marble-hunter

import { LIBRARY } from './library.js';
import { $, esc, fromRoot, initSite, setTitle, fileURL, isPlaceholder, homeURL, tagsHTML } from './site.js';

initSite();

// Pictures for the gallery buttons. These stay up here: the page is built right below.
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CROSS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';

const navButtons = (what) => `
  <button class="nav nav--prev" type="button" aria-label="Previous ${what}">${ARROW}</button>
  <button class="nav nav--next" type="button" aria-label="Next ${what}">${ARROW}</button>`;

const id = new URLSearchParams(window.location.search).get('g');
const game = LIBRARY.find((g) => g.id === id && g.about && !g.tags.includes('read'));
const root = $('game');

if (game) {
  render(game);
} else {
  setTitle('Game not found');
  root.innerHTML = `
    <h1 class="page-title">No game here</h1>
    <p class="lead">That link does not match a game on this site.</p>
    <p><a class="btn btn--red" href="${esc(homeURL())}">See all the games</a></p>`;
}

// ---------- the buttons: play, download, phone ----------

function actions(g) {
  if (g.tags.includes('soon')) {
    return `<p class="soon"><strong>Coming soon</strong><span>${esc(g.status || 'Work in progress')}. There is nothing to download yet.</span></p>`;
  }
  const out = [];
  if (g.play) out.push(`<a class="btn btn--red btn--big" href="${esc(fromRoot(g.play))}">Play in your browser</a>`);
  if (g.file) {
    const url = fileURL(g.file);
    const label = `Download for PC${g.version ? ' (v' + esc(g.version) + ')' : ''}`;
    out.push(!isPlaceholder(url) && g.ready !== false
      ? `<a class="btn btn--red btn--big" id="dl" href="${esc(url)}" download>${label}</a>`
      : `<button class="btn btn--red btn--big" id="dl" type="button" disabled>${label}</button><p class="small">The download is not up yet.</p>`);
  }
  (g.mobile || []).forEach((m) => out.push(`<a class="btn btn--pink btn--big" href="${esc(m.href)}">${esc(m.label)}</a>`));
  if (!out.length) out.push('<button class="btn btn--red btn--big" type="button" disabled>Not out yet</button>');
  return out.join('');
}

// ---------- the gallery: trailer first, then the gif and screenshots ----------

function media(g) {
  const list = [];
  if (g.video) list.push({ type: 'video', src: fileURL(g.video.src), thumb: fromRoot(g.video.poster || g.tile), alt: `${g.title} trailer` });
  if (g.gif) list.push({ type: 'image', src: fromRoot(g.gif), thumb: fromRoot(g.tile), alt: `${g.title} gameplay`, moving: true });
  (g.shots || []).forEach((s) => list.push({ type: 'image', src: fromRoot(s.src), thumb: fromRoot(s.src), alt: s.alt }));
  if (!list.length) list.push({ type: 'image', src: fromRoot(g.tile), thumb: fromRoot(g.tile), alt: g.title });
  return list;
}

// Calls go(-1) or go(1) on a sideways swipe. Up and down still scrolls the page.
// Returns a function that says if a swipe just happened, so it does not also count as a tap.
function onSwipe(el, go) {
  let from = null;
  let last = 0;
  el.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    const zoomed = window.visualViewport && window.visualViewport.scale > 1.05;
    from = e.touches.length === 1 && !zoomed ? { x: t.clientX, y: t.clientY } : null;
    // The bottom of the video is its own play bar. Leave that alone.
    const video = e.target.closest('video');
    if (from && video && t.clientY > video.getBoundingClientRect().bottom - 70) from = null;
  }, { passive: true });
  el.addEventListener('touchend', (e) => {
    if (!from) return;
    const dx = e.changedTouches[0].clientX - from.x;
    const dy = e.changedTouches[0].clientY - from.y;
    from = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    last = Date.now();
    go(dx < 0 ? 1 : -1);
  }, { passive: true });
  el.addEventListener('touchcancel', () => { from = null; });
  return () => Date.now() - last < 250;
}

function mountGallery(list) {
  const stage = $('stage');
  const strip = $('strip');
  const box = $('lightbox');
  const many = list.length > 1;
  const pictures = list.map((m, i) => i).filter((i) => list[i].type === 'image');   // the large view skips the video
  let now = 0;

  strip.innerHTML = !many ? '' : list.map((m, i) => `
    <button class="thumb" type="button" data-i="${i}" aria-label="Show ${esc(m.alt)}">
      <img src="${esc(m.thumb)}" alt="" width="1280" height="720">
      ${m.type === 'video' || m.moving ? '<span class="thumb-play" aria-hidden="true"></span>' : ''}
    </button>`).join('');

  stage.innerHTML = `<div class="stage-view"></div>${many ? navButtons('picture') : ''}`;
  const view = stage.querySelector('.stage-view');
  if (many) strip.insertAdjacentHTML('afterend', '<p class="under small"><span class="count" id="galleryCount" aria-live="polite"></span><span class="keys">Use the <kbd>&larr;</kbd> <kbd>&rarr;</kbd> arrow keys to browse</span></p>');

  box.innerHTML = `
    <figure class="lb-fig"><img id="lightboxImg" alt=""><figcaption class="lb-cap" aria-live="polite"><span class="count"></span> <span class="lb-text"></span></figcaption></figure>
    ${pictures.length > 1 ? navButtons('screenshot') : ''}
    <button class="nav nav--close" type="button" aria-label="Close the large view">${CROSS}</button>`;

  box.tabIndex = -1;

  const preload = (i) => { if (list[i].type === 'image') new Image().src = list[i].src; };

  function show(i) {
    now = i;
    const m = list[i];
    const hadFocus = view.contains(document.activeElement);

    strip.querySelectorAll('.thumb').forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
    const thumb = strip.children[i];
    if (thumb) strip.scrollTo({ left: thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2, behavior: 'smooth' });
    if (many) $('galleryCount').textContent = `${i + 1} / ${list.length}`;

    if (m.type === 'video') {
      view.innerHTML = `<video src="${esc(m.src)}" poster="${esc(m.thumb)}" controls playsinline preload="metadata" aria-label="${esc(m.alt)}"></video>`;
    } else {
      view.innerHTML = `<button class="stage-zoom" type="button" aria-label="Enlarge: ${esc(m.alt)}"><img src="${esc(m.src)}" alt="${esc(m.alt)}" width="1280" height="720"></button>`;
      view.firstElementChild.addEventListener('click', () => { if (!swiped()) openBox(); });
    }
    if (hadFocus) (view.querySelector('.stage-zoom') || stage.querySelector('.nav--next')).focus({ preventScroll: true });
  }
  function step(d) {
    if (!many) return;
    show((now + d + list.length) % list.length);
    preload((now + d + list.length) % list.length);   // the next one is ready before it is asked for
  }

  // ----- the large view -----

  function fillBox() {
    const at = pictures.indexOf(now);
    $('lightboxImg').src = list[now].src;
    $('lightboxImg').alt = list[now].alt;
    box.querySelector('.lb-text').textContent = list[now].alt;
    if (pictures.length > 1) box.querySelector('.count').textContent = `${at + 1} / ${pictures.length}`;
  }
  function openBox() {
    fillBox();
    box.showModal();
    box.focus();     // so no button looks picked before you press anything
  }
  function stepBox(d) {
    if (pictures.length < 2) return;
    const at = (pictures.indexOf(now) + d + pictures.length) % pictures.length;
    show(pictures[at]);     // the page behind follows along, so closing leaves you on the same picture
    fillBox();
    preload(pictures[(at + d + pictures.length) % pictures.length]);
  }

  // ----- mouse, touch and keyboard -----

  const swiped = onSwipe(stage, step);
  const swipedBox = onSwipe(box, stepBox);

  strip.addEventListener('click', (e) => {
    const b = e.target.closest('.thumb');
    if (b) show(Number(b.dataset.i));
  });
  stage.addEventListener('click', (e) => {
    const b = e.target.closest('.nav');
    if (b) step(b.classList.contains('nav--next') ? 1 : -1);
  });
  box.addEventListener('click', (e) => {
    const b = e.target.closest('.nav');
    if (b && !b.classList.contains('nav--close')) stepBox(b.classList.contains('nav--next') ? 1 : -1);
    else if (!swipedBox()) box.close();
  });
  document.addEventListener('keydown', (e) => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!d || e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return;
    // Leave typing and the video's own keys alone, and stay out of the login window.
    if (e.target.closest && e.target.closest('input, textarea, select, video, [contenteditable]')) return;
    const open = document.querySelector('dialog[open]');
    if (open && open !== box) return;
    e.preventDefault();
    if (open) { stepBox(d); return; }
    const onThumb = strip.contains(document.activeElement);
    step(d);
    if (onThumb) strip.children[now].focus({ preventScroll: true });
  });

  show(0);
}

// ---------- the page ----------

function versions(g) {
  if (!g.notes || !g.notes.length) return '';
  return `
    <section class="block">
      <h2>Versions</h2>
      <ol class="versions">${g.notes.map((n) => `
        <li>
          <h3>v${esc(n.version)} <span class="small">${esc(n.date)}</span></h3>
          <ul>${n.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>
          ${n.file && !isPlaceholder(fileURL(n.file)) ? `<a class="chip" href="${esc(fileURL(n.file))}" download>Download v${esc(n.version)}${n.size ? ` <span>${esc(n.size)}</span>` : ''}</a>` : ''}
        </li>`).join('')}</ol>
    </section>`;
}

function render(g) {
  setTitle(g.title);
  const facts = [
    ['Type', g.kind],
    ['Status', g.status],
    ['Version', g.version && 'v' + g.version],
    ['Released', g.released],
    ['Runs on', g.platform],
    ['Made with', g.engine],
    ['Size', g.size],
  ].filter(([, v]) => v);

  root.innerHTML = `
    <p class="back"><a href="${esc(homeURL())}">All games</a></p>
    <h1 class="page-title">${esc(g.title)}</h1>
    <div class="store">
      <div class="gallery">
        <div class="stage" id="stage"></div>
        <div class="strip" id="strip"></div>
      </div>
      <aside class="buy">
        <img class="buy-art" src="${esc(fromRoot(g.tile))}" alt="" width="1280" height="720">
        <p class="lead">${esc(g.tagline)}</p>
        ${g.tags.includes('soon') ? '' : `<p class="tags">${tagsHTML(g)}</p>`}
        <div class="buy-actions">${actions(g)}</div>
        <dl class="facts">${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      </aside>
    </div>
    <div class="columns">
      <div>
        <section class="block prose">
          <h2>About the game</h2>
          ${g.about.map((p) => `<p>${esc(p)}</p>`).join('')}
        </section>
        ${g.install && g.install.length ? `
        <section class="block prose">
          <h2>How to install it</h2>
          <ol>${g.install.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
        </section>` : ''}
      </div>
      <div>
        ${g.controls && g.controls.length ? `
        <section class="block">
          <h2>Controls</h2>
          <table class="table">
            <thead><tr><th scope="col">Action</th><th scope="col">Keyboard</th><th scope="col">Gamepad</th></tr></thead>
            <tbody>${g.controls.map((r) => `<tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td><td>${esc(r[2] || '-')}</td></tr>`).join('')}</tbody>
          </table>
        </section>` : ''}
        ${versions(g)}
      </div>
    </div>`;
  mountGallery(media(g));
}
