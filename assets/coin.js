// Draws the coins in code, so the whole set shares one look: a gold rim and
// a colored center with the game's emblem. Returns a data URL so a coin can
// be used in an <img>, in the canvas jar, or as the favicon.
//
// To make a coin for a new game: add an entry to EMBLEMS and ENAMEL below,
// then use the same name as `emblem` in games.js.

const INK = '#1a0f0a';
const CREAM = '#f1e6d2';
const GOLD = '#F2B84B';

const EMBLEMS = {
  // G1: crossed spears behind a round shield (black figure on terracotta)
  arena: `
    <g stroke="${INK}" stroke-width="3" stroke-linecap="round">
      <line x1="30" y1="68" x2="70" y2="30"/>
      <line x1="70" y1="68" x2="30" y2="30"/>
    </g>
    <polygon points="74.4,25.8 72.4,32.5 67.6,27.5" fill="${INK}"/>
    <polygon points="25.6,25.8 27.6,32.5 32.4,27.5" fill="${INK}"/>
    <circle cx="50" cy="48" r="14" fill="${INK}" stroke="${CREAM}" stroke-width="2"/>
    <circle cx="50" cy="48" r="8" fill="none" stroke="${CREAM}" stroke-width="1.2"/>
    <circle cx="50" cy="48" r="3" fill="${CREAM}"/>`,
  // The site coin. The letter is a placeholder until the real logo is added.
  site: `
    <text x="50" y="63" text-anchor="middle" font-family="'Space Mono', monospace"
      font-size="44" font-weight="700" fill="${GOLD}">C</text>`,
  // The Coin + button: a bold gold plus sign on the dark site enamel
  plus: `
    <path d="M50 24v52M24 50h52" stroke="${GOLD}" stroke-width="13" stroke-linecap="round"/>
    <path d="M50 27v46M27 50h46" stroke="#FFE29A" stroke-width="3" stroke-linecap="round" stroke-opacity=".7"/>`,
  // Empty slot
  locked: `
    <text x="50" y="62" text-anchor="middle" font-family="'Space Mono', monospace"
      font-size="40" font-weight="700" fill="#9089B3">?</text>`,
};

const ENAMEL = { arena: '#c8662c', site: '#171426', plus: '#171426', locked: '#1F1B33' };

export function coinSVG({ emblem = 'locked', label = '' } = {}) {
  const locked = emblem === 'locked';
  const [hi, mid, lo] = locked
    ? ['#6d6890', '#4b4668', '#2c2745']
    : ['#FFE29A', GOLD, '#9A6414'];
  const edge = locked ? '#1b1830' : '#5a3a0c';
  const text = label
    ? `<text x="50" y="79" text-anchor="middle" font-family="'Space Mono', monospace"
         font-size="9" font-weight="700" letter-spacing="1" fill="${CREAM}">${label}</text>`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <defs>
    <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${hi}"/><stop offset=".5" stop-color="${mid}"/><stop offset="1" stop-color="${lo}"/>
    </linearGradient>
    <linearGradient id="bevel" x1="1" y1="1" x2="0" y2="0">
      <stop offset="0" stop-color="${hi}"/><stop offset=".5" stop-color="${mid}"/><stop offset="1" stop-color="${lo}"/>
    </linearGradient>
  </defs>
  <circle cx="50" cy="50" r="48" fill="url(#rim)" stroke="${edge}" stroke-width="1.5"/>
  <circle cx="50" cy="50" r="44.5" fill="none" stroke="#fff6d8" stroke-opacity=".45" stroke-width="1" stroke-dasharray="1.6 2.4"/>
  <circle cx="50" cy="50" r="38" fill="url(#bevel)"/>
  <circle cx="50" cy="50" r="35" fill="${ENAMEL[emblem] || ENAMEL.locked}" stroke="${edge}" stroke-width="1"/>
  ${EMBLEMS[emblem] || EMBLEMS.locked}
  ${text}
</svg>`;
}

export function coinURL(options) {
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(coinSVG(options));
}
