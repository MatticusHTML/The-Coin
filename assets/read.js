// Builds one read from library.js. Which page comes from the link: ?i=suno-vs-elevenlabs
// It knows two layouts, and a read can mix them:
//   pairs                       two tracks side by side with players, then a facts table
//   topLinks, sections, links   a guide: links first, then pictures, clips, scores, lists and tables

import { LIBRARY } from './library.js';
import { $, esc, initSite, setTitle, fileURL, fromRoot, isPlaceholder, homeURL, tagsHTML } from './site.js';

initSite();

const id = new URLSearchParams(window.location.search).get('i');
const page = LIBRARY.find((d) => d.id === id && d.tags.includes('read'));
const root = $('read');
const onLocalhost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
const audioLive = !isPlaceholder(fileURL(''));
const PRICE_WORDS = { free: 'Free', half: 'Half free', paid: 'Paid' };

if (!page) {
  setTitle('Page not found');
  root.innerHTML = `
    <h1 class="page-title">Nothing here</h1>
    <p class="lead">That link does not match a page on this site.</p>
    <p><a class="btn btn--red" href="${esc(homeURL())}">See everything</a></p>`;
} else {
  render(page);
}

function priceTag(price) {
  return `<span class="price price--${esc(price)}">${esc(PRICE_WORDS[price])}</span>`;
}

// The price tag of a tool, looked up by name in the read's `prices`. Empty for anything else.
function tagFor(name) {
  const price = Object.keys(PRICE_WORDS).find((k) => ((page.prices || {})[k] || []).includes(name));
  return price ? ` ${priceTag(price)}` : '';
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

// A picture, or a silent looping clip when it has `video` (src is then the still shown first).
function picture(pic) {
  const media = pic.video
    ? `<video src="${esc(fromRoot(pic.video))}" poster="${esc(fromRoot(pic.src))}" aria-label="${esc(pic.alt)}"${pic.shape ? ` style="aspect-ratio: ${esc(pic.shape)}"` : ''} muted loop playsinline controls preload="none"></video>`
    : `<a href="${esc(fromRoot(pic.src))}" target="_blank" rel="noopener"><img src="${esc(fromRoot(pic.src))}" alt="${esc(pic.alt)}" loading="lazy"></a>`;
  return `
    <figure class="look${pic.narrow ? ' look--narrow' : ''}">
      ${pic.who ? `<h3 class="track-who">${esc(pic.who)}</h3>` : ''}
      ${media}
      ${pic.note || pic.link ? `<figcaption class="small">${esc(pic.note || '')}${pic.link ? ` <a href="${esc(pic.link.href)}" target="_blank" rel="noopener">${esc(pic.link.label)}</a>` : ''}</figcaption>` : ''}
      ${pic.file ? `<div class="chips look-file"><a class="chip" href="${esc(fromRoot(pic.file.src))}" download>${esc(pic.file.label)} <span>${esc(pic.file.size)}</span></a></div>` : ''}
    </figure>`;
}

function sectionTable(s) {
  return `
      <table class="table table--facts table--stack${s.cols.length > 3 ? ' table--wide' : ''}">
        <caption>${esc(s.caption)}</caption>
        <thead><tr><td></td>${s.cols.map((c) => `<th scope="col">${esc(c)}${tagFor(c)}</th>`).join('')}</tr></thead>
        <tbody>${s.rows.map((r) => `<tr><th scope="row">${esc(r[0])}${tagFor(r[0])}</th>${s.cols.map((c, i) => `<td data-col="${esc(c)}">${esc(r[i + 1])}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>`;
}

// Dots out of 5, always with the number next to them.
function scoreTable(s) {
  const dots = (n) => `<span class="score"><span class="dots" aria-hidden="true">${'<i></i>'.repeat(n)}${'<i class="off"></i>'.repeat(5 - n)}</span> ${n}</span>`;
  return `
      <table class="table table--facts table--stack table--wide table--scores">
        <caption>${esc(s.caption)}</caption>
        <thead><tr><td></td>${s.scores.cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
        <tbody>${s.scores.rows.map(([name, how, ...n]) => `<tr><th scope="row">${esc(name)}${tagFor(name)} <span class="how">${esc(how)}</span></th>${s.scores.cols.map((c, i) => `<td data-col="${esc(c)}">${dots(n[i])}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>`;
}

function cardsBlock(s) {
  return `
      <div class="tool-cards">${s.cards.map((c) => `
        <article class="tool-card">
          <h3 class="track-who">${esc(c.who)}${tagFor(c.who)}</h3>
          <p class="how">${esc(c.how)}</p>
          <dl>${c.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
        </article>`).join('')}
      </div>`;
}

function sectionBlock(s) {
  const list = s.steps ? 'ol' : 'ul';
  return `
    <section class="block" aria-labelledby="h-${esc(s.id)}">
      <h2 id="h-${esc(s.id)}">${esc(s.title)}</h2>
      ${s.text ? `<p class="look-text">${esc(s.text)}</p>` : ''}
      ${s.pics ? `<div class="looks${s.small ? ' looks--small' : ''}">${s.pics.map(picture).join('')}</div>` : ''}
      ${s.scores ? scoreTable(s) : ''}
      ${s.cards ? cardsBlock(s) : ''}
      ${s.points ? `<div class="prose"><${list}>${s.points.map((t) => `<li>${esc(t)}</li>`).join('')}</${list}></div>` : ''}
      ${s.rows ? sectionTable(s) : ''}
    </section>`;
}

function chips(items) {
  return `<div class="chips">${items.map((l) => `<a class="chip" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}</div>`;
}

function topLinksBlock(groups) {
  return `
    <nav class="top-links" aria-label="Every site in this guide">${groups.map((g) => `
      <div>
        <h2>${esc(g.title)}</h2>
        ${chips(g.items)}
      </div>`).join('')}
    </nav>`;
}

// Jump links for a long guide. Set jump: true on the read to show them.
function jumpBlock(sections) {
  return `
    <nav class="jump" aria-label="On this page">
      <h2>On this page</h2>
      <ol>${sections.map((s) => `<li><a href="#h-${esc(s.id)}">${esc(s.title)}</a></li>`).join('')}</ol>
    </nav>`;
}

// Clips play by themselves only while they are on screen, and not at all for people who
// asked their device for less motion. The controls are always there.
function playOnScreen(clips) {
  if (!clips.length || !('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const seen = new IntersectionObserver((list) => list.forEach((e) => {
    if (e.isIntersecting) e.target.play().catch(() => {});
    else e.target.pause();
  }), { threshold: 0.4 });
  clips.forEach((c) => seen.observe(c));
}

function priceLinksBlock(columns) {
  return `
    <nav class="top-links price-links" aria-label="Every tool, sorted by price">${columns.map((c) => `
      <div>
        <h2>${priceTag(c.price)}</h2>
        <p class="small">${esc(c.text)}</p>
        <div class="price-groups">${c.groups.map((g) => `
          <section>
            <h3>${esc(g.title)}</h3>
            <ul>${g.items.map((l) => `<li><a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>${l.note ? ` <span class="small">${esc(l.note)}</span>` : ''}</li>`).join('')}</ul>
          </section>`).join('')}
        </div>
      </div>`).join('')}
    </nav>`;
}

function linksBlock(groups) {
  return `
    <section class="block" aria-labelledby="hLinks">
      <h2 id="hLinks">More links</h2>
      <div class="columns link-groups">${groups.map((g) => `
        <div>
          <h3 class="track-who">${esc(g.title)}</h3>
          ${chips(g.items)}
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
    ${p.topLinks ? topLinksBlock(p.topLinks) : ''}
    ${p.priceLinks ? priceLinksBlock(p.priceLinks) : ''}
    <section class="block prose" aria-labelledby="hRead">
      <h2 id="hRead">Read this first</h2>
      <p>${esc(p.about[0])}</p>
      ${intro}
    </section>
    ${p.jump ? jumpBlock(p.sections) : ''}
    ${(p.sections || []).map(sectionBlock).join('')}
    ${(p.pairs || []).map(pairBlock).join('')}
    ${take}
    ${p.links ? linksBlock(p.links) : ''}
    ${method}`;

  playOnScreen([...root.querySelectorAll('.look video')]);

  // Only one track plays at a time.
  const players = [...root.querySelectorAll('audio')];
  players.forEach((a) => a.addEventListener('play', () => players.forEach((b) => { if (b !== a) b.pause(); })));
}
