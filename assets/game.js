// Builds one game page from library.js. Which game comes from the link: ?g=the-marble-hunter

import { LIBRARY } from './library.js';
import { $, esc, fromRoot, initSite, setTitle, fileURL, isPlaceholder, homeURL, tagsHTML } from './site.js';

initSite();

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

function mountGallery(list) {
  const stage = $('stage');
  const strip = $('strip');

  strip.innerHTML = list.length < 2 ? '' : list.map((m, i) => `
    <button class="thumb" type="button" data-i="${i}" aria-label="Show ${esc(m.alt)}">
      <img src="${esc(m.thumb)}" alt="" width="1280" height="720">
      ${m.type === 'video' || m.moving ? '<span class="thumb-play" aria-hidden="true"></span>' : ''}
    </button>`).join('');

  function show(i) {
    const m = list[i];
    strip.querySelectorAll('.thumb').forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
    if (m.type === 'video') {
      stage.innerHTML = `<video src="${esc(m.src)}" poster="${esc(m.thumb)}" controls playsinline preload="metadata" aria-label="${esc(m.alt)}"></video>`;
      return;
    }
    stage.innerHTML = `<button class="stage-zoom" type="button" aria-label="Enlarge: ${esc(m.alt)}"><img src="${esc(m.src)}" alt="${esc(m.alt)}" width="1280" height="720"></button>`;
    stage.firstElementChild.addEventListener('click', () => {
      $('lightboxImg').src = m.src;
      $('lightboxImg').alt = m.alt;
      $('lightbox').showModal();
    });
  }
  strip.addEventListener('click', (e) => {
    const b = e.target.closest('.thumb');
    if (b) show(Number(b.dataset.i));
  });
  $('lightbox').addEventListener('click', () => $('lightbox').close());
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
