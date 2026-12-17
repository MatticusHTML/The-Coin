// Builds one game page from downloads.js. Which game comes from the link: ?g=the-marble-hunter

import { PLUS_NAME } from './config.js';
import { DOWNLOADS } from './downloads.js';
import { $, esc, fromRoot, initHeader, setTitle, downloadURL, isPlaceholder, listURL } from './plus-common.js';

initHeader();
$('kicker').textContent = '// downloadable games';

const id = new URLSearchParams(window.location.search).get('g');
const game = DOWNLOADS.find((g) => g.id === id && !g.soon && g.category !== 'info');
const root = $('game');

if (!game) {
  setTitle('Game not found');
  root.innerHTML = `
    <div class="notfound">
      <h2>No game here</h2>
      <p>That link does not match a game on ${esc(PLUS_NAME)}.</p>
      <a class="btn btn--primary" href="${esc(listURL())}">See all downloads</a>
    </div>`;
} else {
  render(game);
}

function render(g) {
  setTitle(g.title);
  const url = downloadURL(g);
  const live = !isPlaceholder(url) && g.ready !== false;

  const facts = [
    ['Version', 'v' + g.version],
    ['Released', g.released],
    ['Platform', g.platform],
    ['Made with', g.engine],
    g.size ? ['Size', g.size] : null,
  ].filter(Boolean);

  const button = live
    ? `<a class="btn btn--primary btn--big" id="dl" href="${esc(url)}" download>Download v${esc(g.version)}</a>`
    : `<button class="btn btn--primary btn--big" id="dl" type="button" disabled>Download v${esc(g.version)}</button>
       <p class="dl-note">Download is not live yet.</p>`;

  const controls = g.controls && g.controls.length ? `
    <section class="block" aria-labelledby="hControls">
      <h2 class="rack-label" id="hControls">$ controls</h2>
      <table class="controls">
        <thead><tr><th scope="col">Action</th><th scope="col">Keyboard</th><th scope="col">Gamepad</th></tr></thead>
        <tbody>${g.controls.map((r) => `<tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td><td>${esc(r[2] || '-')}</td></tr>`).join('')}</tbody>
      </table>
    </section>` : '';

  const shots = g.shots && g.shots.length ? `
    <section class="block" aria-labelledby="hShots">
      <h2 class="rack-label" id="hShots">$ screenshots</h2>
      <div class="shots">
        ${g.shots.map((s, i) => `
          <button class="shot" type="button" data-i="${i}" aria-label="Enlarge screenshot ${i + 1}: ${esc(s.alt)}">
            <img src="${esc(fromRoot(s.src))}" alt="${esc(s.alt)}" loading="lazy">
          </button>`).join('')}
      </div>
    </section>` : '';

  const install = g.install && g.install.length ? `
    <section class="block" aria-labelledby="hInstall">
      <h2 class="rack-label" id="hInstall">$ how to play</h2>
      <ol class="steps">${g.install.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
    </section>` : '';

  const notes = g.notes && g.notes.length ? `
    <section class="block" aria-labelledby="hNotes">
      <h2 class="rack-label" id="hNotes">$ version history</h2>
      ${g.notes.map((n) => `
        <div class="note">
          <p class="note-head"><span class="version-chip">v${esc(n.version)}</span> <span class="note-date">${esc(n.date)}</span></p>
          <ul>${n.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>
        </div>`).join('')}
    </section>` : '';

  root.innerHTML = `
    <p class="crumbs"><a href="${esc(listURL(g.category))}">&larr; All downloads</a></p>
    <section class="hero">
      <div class="hero-media">
        <img id="heroImg" src="${esc(fromRoot(g.gif || g.tile))}" alt="${esc(g.title)} gameplay">
      </div>
      <aside class="buy">
        <p class="tile-tag">${esc(g.kind)}</p>
        <h2 class="game-title">${esc(g.title)} <span class="version-chip" id="versionChip">v${esc(g.version)}</span></h2>
        <p class="game-tagline">${esc(g.tagline)}</p>
        ${button}
        <dl class="facts">${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      </aside>
    </section>
    <section class="block" aria-labelledby="hAbout">
      <h2 class="rack-label" id="hAbout">$ about</h2>
      ${g.about.map((p) => `<p class="about">${esc(p)}</p>`).join('')}
    </section>
    ${shots}
    ${controls}
    ${install}
    ${notes}`;

  // If the gif is missing, fall back to the tile picture.
  const hero = $('heroImg');
  hero.addEventListener('error', () => {
    if (g.tile && !hero.dataset.fell) { hero.dataset.fell = '1'; hero.src = fromRoot(g.tile); }
  });

  // Click a screenshot to see it large.
  const box = $('lightbox');
  const big = $('lightboxImg');
  root.querySelectorAll('.shot').forEach((b) => {
    b.addEventListener('click', () => {
      const s = g.shots[Number(b.dataset.i)];
      big.src = fromRoot(s.src);
      big.alt = s.alt;
      box.showModal();
    });
  });
  box.addEventListener('click', () => box.close());
}
