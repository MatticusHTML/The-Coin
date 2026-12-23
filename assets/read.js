// Builds one read from library.js. Which page comes from the link: ?i=suno-vs-elevenlabs
// It knows two layouts, and a read can mix them:
//   pairs                 two tracks side by side with players, then a facts table
//   looks, facts, links   pictures side by side, one facts table, and links out

import { LIBRARY } from './library.js';
import { $, esc, initSite, setTitle, fileURL, fromRoot, isPlaceholder, homeURL, tagsHTML } from './site.js';

initSite();

const id = new URLSearchParams(window.location.search).get('i');
const page = LIBRARY.find((d) => d.id === id && d.tags.includes('read'));
const root = $('read');
const onLocalhost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
const audioLive = !isPlaceholder(fileURL(''));

if (!page) {
  setTitle('Page not found');
  root.innerHTML = `
    <h1 class="page-title">Nothing here</h1>
    <p class="lead">That link does not match a page on this site.</p>
    <p><a class="btn btn--red" href="${esc(homeURL())}">See everything</a></p>`;
} else {
  render(page);
}

function trackCard(t) {
  const player = audioLive
    ? `<audio controls preload="none" src="${esc(fileURL(t.mp3))}"></audio>`
    : '<p class="small">Audio is not live yet.</p>';
  const links = (t.downloads || []).map((d) => (audioLive
    ? `<a class="chip" href="${esc(fileURL(d.file))}" download>${esc(d.label)} <span>${esc(d.size)}</span></a>`
    : `<span class="chip chip--off">${esc(d.label)} <span>${esc(d.size)}</span></span>`)).join('');
  return `
    <div class="track">
      <h3 class="track-who">${esc(t.who)}</h3>
      ${player}
      <p class="small">Playing the MP3 (${esc(t.size)})</p>
      ${links ? `<div class="chips">${links}</div>` : '<p class="small">No extra downloads for this one.</p>'}
    </div>`;
}

function hearBlock(pair) {
  if (pair.hear && pair.hear.trim()) {
    return `<div class="hear"><h3>What I hear</h3><p>${esc(pair.hear)}</p></div>`;
  }
  // Empty notes stay hidden on the live site. On localhost a dashed box shows where they go.
  if (onLocalhost) {
    return '<div class="hear hear--empty"><h3>What I hear</h3><p>Empty. Only you see this box while previewing. Write your notes in the <code>hear</code> field of this pair in assets/library.js and they show up here.</p></div>';
  }
  return '';
}

function pairBlock(pair) {
  return `
    <section class="block pair" aria-labelledby="h-${esc(pair.id)}">
      <h2 id="h-${esc(pair.id)}">${esc(pair.title)}</h2>
      <dl class="asked">${pair.asked.map(([who, what]) => `<div><dt>${esc(who)} was asked for</dt><dd>${esc(what)}</dd></div>`).join('')}</dl>
      <div class="tracks">${pair.tracks.map(trackCard).join('')}</div>
      <table class="table table--facts">
        <caption>Measured facts</caption>
        <thead><tr><th scope="col"></th>${pair.tracks.map((t) => `<th scope="col">${esc(t.who)}</th>`).join('')}</tr></thead>
        <tbody>${pair.rows.map((r) => `<tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody>
      </table>
      ${hearBlock(pair)}
    </section>`;
}

function picture(pic) {
  return `
    <figure class="look${pic.narrow ? ' look--narrow' : ''}">
      ${pic.who ? `<h3 class="track-who">${esc(pic.who)}</h3>` : ''}
      <a href="${esc(fromRoot(pic.src))}" target="_blank" rel="noopener"><img src="${esc(fromRoot(pic.src))}" alt="${esc(pic.alt)}" loading="lazy"></a>
      ${pic.note || pic.link ? `<figcaption class="small">${esc(pic.note || '')}${pic.link ? ` <a href="${esc(pic.link.href)}" target="_blank" rel="noopener">${esc(pic.link.label)}</a>` : ''}</figcaption>` : ''}
    </figure>`;
}

function lookBlock(look) {
  return `
    <section class="block" aria-labelledby="h-${esc(look.id)}">
      <h2 id="h-${esc(look.id)}">${esc(look.title)}</h2>
      <p class="look-text">${esc(look.text)}</p>
      <div class="looks${look.small ? ' looks--small' : ''}${look.pics.length === 1 ? ' looks--one' : ''}">${look.pics.map(picture).join('')}</div>
    </section>`;
}

function factsBlock(f) {
  return `
    <section class="block" aria-labelledby="hFacts">
      <h2 id="hFacts">${esc(f.title)}</h2>
      <table class="table table--facts table--stack">
        <caption>${esc(f.caption)}</caption>
        <thead><tr><td></td>${f.cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
        <tbody>${f.rows.map((r) => `<tr><th scope="row">${esc(r[0])}</th>${f.cols.map((c, i) => `<td data-col="${esc(c)}">${esc(r[i + 1])}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </section>`;
}

function linksBlock(groups) {
  return `
    <section class="block" aria-labelledby="hLinks">
      <h2 id="hLinks">Links</h2>
      <div class="columns link-groups">${groups.map((g) => `
        <div>
          <h3 class="track-who">${esc(g.title)}</h3>
          <div class="chips">${g.items.map((l) => `<a class="chip" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}</div>
        </div>`).join('')}</div>
    </section>`;
}

function render(p) {
  setTitle(p.title);
  const intro = (p.intro || []).map((t) => `<p>${esc(t)}</p>`).join('');
  const take = p.takeaways && p.takeaways.length ? `
    <section class="block prose" aria-labelledby="hTake">
      <h2 id="hTake">${esc(p.takeawaysTitle || 'What the numbers say')}</h2>
      <ul>${p.takeaways.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
    </section>` : '';
  const method = p.method && p.method.length ? `
    <section class="block prose" aria-labelledby="hMethod">
      <h2 id="hMethod">${esc(p.methodTitle || 'How it was measured')}</h2>
      <ul>${p.method.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
    </section>` : '';

  root.innerHTML = `
    <p class="back"><a href="${esc(homeURL())}">All games</a></p>
    <h1 class="page-title">${esc(p.title)}</h1>
    <p class="lead">${esc(p.tagline)}</p>
    <p class="tags">${tagsHTML(p)} <span class="small">${esc(p.kind)}, updated ${esc(p.updated)}</span></p>
    <section class="block prose" aria-labelledby="hRead">
      <h2 id="hRead">Read this first</h2>
      <p>${esc(p.about[0])}</p>
      ${intro}
    </section>
    ${(p.looks || []).map(lookBlock).join('')}
    ${(p.pairs || []).map(pairBlock).join('')}
    ${p.facts ? factsBlock(p.facts) : ''}
    ${take}
    ${p.links ? linksBlock(p.links) : ''}
    ${method}`;

  // Only one track plays at a time.
  const players = [...root.querySelectorAll('audio')];
  players.forEach((a) => a.addEventListener('play', () => players.forEach((b) => { if (b !== a) b.pause(); })));
}
