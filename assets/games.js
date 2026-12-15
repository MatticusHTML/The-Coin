// One entry per game. Add an entry and it shows up as a tile on the home
// screen and as a coin in the jar.
//
//   id       slot number shown on the tile, like G1. Also the link anchor: /#g1
//   href     the game's own page (a folder with an index.html, ends with a slash)
//   kind     short label above the title
//   meta     small text at the bottom left of the tile
//   access   'free' = play without logging in, 'account' = needs an account
//   emblem   which picture goes on the coin (see EMBLEMS in coin.js)
//   soon     true = empty slot: no link, no coin in the jar
export const GAMES = [
  {
    id: 'G1',
    href: 'games/gladiator-arena/',
    title: 'Gladiator Arena',
    kind: 'Sandbox',
    blurb: 'Drag fighters onto the field, press Fight, and watch the battle. Black-figure pottery style.',
    meta: '14 classes',
    access: 'free',
    emblem: 'arena',
  },
  { id: 'G2', soon: true },
  { id: 'G3', soon: true },
  { id: 'G4', soon: true },
];
