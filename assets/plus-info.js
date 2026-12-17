// Builds one informational page from downloads.js. Which page comes from the link: ?i=suno-vs-elevenlabs
// This builder knows the "pairs" layout (two tracks side by side with players, then a facts table).

import { PLUS_NAME } from './config.js';
import { DOWNLOADS } from './downloads.js';
import { $, esc, fromRoot, initHeader, setTitle, fileURL, isPlaceholder, listURL } from './plus-common.js';

initHeader();
$('kicker').textContent = '// games and good reads';

const id = new URLSearchParams(window.location.search).get('i');
const page = DOWNLOADS.find((d) => d.id === id && !d.soon && d.category === 'info');
const root = $('info');
const onLocalhost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
const audioLive = !isPlaceholder(fileURL(''));

if (!page) {
  setTitle('Page not found');
  root.innerHTML = `
    <div class="notfound">
      <h2>No page here</h2>
      <p>That link does not match a page on ${esc(PLUS_NAME)}.</p>
      <a class="btn btn--primary" href="${esc(listURL('info'))}">See all pages</a>
    </div>`;
} else {
  render(page);
}

function trackCard(t) {
  const player = audioLive
    ? `<audio controls preload="none" src="${esc(fileURL(t.mp3))}"></audio>`
    : '<p class="dl-note">Audio is not live yet.</p>';
  const links = (t.downloads || []).map((d) => (audioLive
    ? `<a class="dl-link" href="${esc(fileURL(d.file))}" download>${esc(d.label)} <span>${esc(d.size)}</span></a>`
    : `<span class="dl-link dl-link--off">${esc(d.label)} <span>${esc(d.size)}</span></span>`)).join('');
  return `
    <div class="track">
      <h4 class="track-who">${esc(t.who)}</h4>
      ${player}
      <p class="track-sub">Playing the MP3 (${esc(t.size)})</p>
      ${links ? `<div class="dl-links">${links}</div>` : '<p class="track-sub">No extra downloads for this one.</p>'}
    </div>`;
}

function hearBlock(pair) {
  if (pair.hear && pair.hear.trim()) {
    return `<div class="hear"><h4 class="hear-title">What I hear</h4><p>${esc(pair.hear)}</p></div>`;
  }
  // Empty notes stay hidden on the live site. On localhost a dashed box shows where they go.
  if (onLocalhost) {
    return '<div class="hear hear--empty"><h4 class="hear-title">What I hear</h4><p>Empty. Only you see this box while previewing. Write your notes in the <code>hear</code> field of this pair in assets/downloads.js and they show up here.</p></div>';
  }
  return '';
}

function pairBlock(pair) {
  return `
    <section class="block pair" aria-labelledby="h-${esc(pair.id)}">
      <h2 class="rack-label" id="h-${esc(pair.id)}">$ ${esc(pair.title.toLowerCase())}</h2>
      <dl class="asked">${pair.asked.map(([who, what]) => `<div><dt>${esc(who)} was asked for</dt><dd>${esc(what)}</dd></div>`).join('')}</dl>
      <div class="tracks">${pair.tracks.map(trackCard).join('')}</div>
      <table class="facts-table">
        <caption>Measured facts</caption>
        <thead><tr><th scope="col"></th>${pair.tracks.map((t) => `<th scope="col">${esc(t.who)}</th>`).join('')}</tr></thead>
        <tbody>${pair.rows.map((r) => `<tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody>
      </table>
      ${hearBlock(pair)}
    </section>`;
}

function render(p) {
  setTitle(p.title);
  const intro = (p.intro || []).map((t) => `<p class="about">${esc(t)}</p>`).join('');
  const take = p.takeaways && p.takeaways.length ? `
    <section class="block" aria-labelledby="hTake">
      <h2 class="rack-label" id="hTake">$ what the numbers say</h2>
      <ul class="plain-list">${p.takeaways.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
    </section>` : '';
  const method = p.method && p.method.length ? `
    <section class="block" aria-labelledby="hMethod">
      <h2 class="rack-label" id="hMethod">$ how it was measured</h2>
      <ul class="plain-list">${p.method.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
    </section>` : '';

  root.innerHTML = `
    <p class="crumbs"><a href="${esc(listURL(p.category))}">&larr; All pages</a></p>
    <section class="info-head">
      <p class="tile-tag">${esc(p.kind)}<span class="sep">/</span>${esc(p.tag2 || '')}</p>
      <h2 class="game-title">${esc(p.title)}</h2>
      <p class="game-tagline">${esc(p.tagline)}</p>
      <p class="info-updated">Updated ${esc(p.updated)}</p>
    </section>
    <section class="block" aria-labelledby="hRead">
      <h2 class="rack-label" id="hRead">$ read this first</h2>
      <p class="about">${esc(p.about[0])}</p>
      ${intro}
    </section>
    ${p.pairs.map(pairBlock).join('')}
    ${take}
    ${method}`;

  // Only one track plays at a time.
  const players = [...root.querySelectorAll('audio')];
  players.forEach((a) => a.addEventListener('play', () => players.forEach((b) => { if (b !== a) b.pause(); })));
}
