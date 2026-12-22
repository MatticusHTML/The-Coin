// Everything on the site lives in this one list: browser games, PC downloads, mobile games
// and reads. Add an entry to LIBRARY and it shows up on the home page, in this order, with
// its tag. The first entry is the one you want people to see first.
//
// EVERY ENTRY
//   id        the link name, lowercase with dashes
//   tags      what it is, one or more of the TAGS below: ['browser'], ['pc'], ['mobile'],
//             ['read'], or a mix like ['pc', 'mobile']
//   title, kind, tagline, tile (a 16:9 picture)
//
// A GAME PEOPLE PLAY IN THE BROWSER
//   play      the game's own folder, like 'games/gladiator-arena/'. With no `about`, the
//             tile goes straight to the game.
//   emblem    which coin it gets in the coin jar (see EMBLEMS in coin.js)
//
// A GAME WITH ITS OWN PAGE (the page is game/?g=<id>; it needs `about`)
//   about     an array of paragraphs
//   version, released, platform, engine, size   facts shown on the page
//   video     { src, poster } a trailer. src is a path in the download bucket or in the site
//             (site paths start with 'assets/')
//   gif, shots [{ src, alt }]                   gameplay gif and screenshots
//   file      where the PC zip lives INSIDE the download bucket (added to DOWNLOAD_BASE_URL)
//   ready     true once the zip is really uploaded. Until then the button stays switched off.
//   mobile    phone downloads: [{ label: 'Get it on Android', href: 'https://...' }]
//   controls  rows of [action, keyboard, gamepad]. Leave [] to hide the table.
//   install   short steps (an array of strings)
//   notes     versions, newest first: [{ version, date, items: [], file, size }]. Give an
//             older version a `file` (a path in the bucket) and it gets its own download link.
//
// A READ (tags ['read']; its page is read/?i=<id>)
//   updated, about, intro, method, takeaways, and `pairs` (see Suno vs ElevenLabs)
//
// Picture and file paths are from the site root or the bucket root. Keep them relative
// (no leading slash).

// The tags, in the order the filter buttons show. A button only appears once something uses it.
export const TAGS = [
  { id: 'browser', label: 'Browser', filter: 'Browser games' },
  { id: 'pc', label: 'PC download', filter: 'PC downloads' },
  { id: 'mobile', label: 'Mobile', filter: 'Mobile games' },
  { id: 'read', label: 'Read', filter: 'Reads' },
];

export const LIBRARY = [
  {
    id: 'gladiator-arena',
    tags: ['browser'],
    title: 'Gladiator Arena',
    kind: 'Battle sandbox',
    tagline: 'Drag fighters onto the field, press Fight, and watch who is left standing.',
    tile: 'assets/media/gladiator-arena/tile.jpg',
    play: 'games/gladiator-arena/',
    emblem: 'arena',
  },
  {
    id: 'the-marble-hunter',
    tags: ['pc'],
    title: 'The Marble Hunter',
    kind: 'Survival horror',
    tagline: 'You are a glass marble. Something huge is hunting you.',
    about: [
      'A small, scary 3D game. You are a glass marble in a quiet neighborhood at night, and a giant toddler with no eyes is hunting through it, smashing everything in its way.',
      'It cannot see, but it follows the nearest marble. Three other marbles are running too, so they can buy you time. Its footsteps break fences, trees, cars and houses, and the rubble can block you as well. It gets a little faster the longer you survive. Stay alive as long as you can.',
    ],
    version: '0.1.0',
    released: '2026-12-17',
    platform: 'Windows 64-bit',
    engine: 'Godot 4.8',
    size: '',
    tile: 'assets/media/the-marble-hunter/tile.jpg',
    gif: 'assets/media/the-marble-hunter/demo.gif',
    shots: [
      { src: 'assets/media/the-marble-hunter/shot-1.jpg', alt: 'The marble on a night street, with the giant toddler far down the road' },
      { src: 'assets/media/the-marble-hunter/shot-2.jpg', alt: 'The toddler smashing through the houses behind the marble' },
      { src: 'assets/media/the-marble-hunter/shot-3.jpg', alt: 'The toddler reaching down to grab the marble' },
      { src: 'assets/media/the-marble-hunter/shot-4.jpg', alt: 'The toddler up close, standing in the rubble' },
      { src: 'assets/media/the-marble-hunter/shot-5.jpg', alt: 'The toddler laughing after catching a marble' },
    ],
    file: 'games/the-marble-hunter/0.1.0/The-Marble-Hunter-0.1.0-win64.zip',
    ready: false,   // set to true after the zip is uploaded to the bucket at the path above
    controls: [
      ['Roll', 'W A S D', 'Left stick'],
      ['Look around', 'Mouse or arrow keys', 'Right stick'],
      ['Dash (every few seconds)', 'Space or Shift', 'A'],
      ['Pause', 'Esc', ''],
      ['Restart', 'R', ''],
    ],
    install: [
      'Download the zip and unzip it anywhere.',
      'Double-click the game file inside.',
      'Windows may warn about an unknown publisher because the game is not code signed. Click More info, then Run anyway.',
    ],
    notes: [
      { version: '0.1.0', date: '2026-12-17', items: ['First playable version.'] },
    ],
  },
  {
    id: 'suno-vs-elevenlabs',
    tags: ['read'],
    title: 'Suno vs ElevenLabs',
    kind: 'Music comparison',
    tagline: 'Two AI music tools, the same three game soundtrack jobs. Press play and read the numbers.',
    tile: 'assets/media/suno-vs-elevenlabs/tile.jpg',
    updated: '2026-12-17',
    about: [
      'Three jobs a game needs music for: a tavern, a fighting game stage and a menu. Each one was made in Suno and in ElevenLabs. Listen to each pair, then check the measured facts under it.',
    ],
    intro: [
      'The measurements on this page were made by software, on the exact files you can play here, by an AI assistant that cannot hear audio. So this page says nothing about which one sounds better. That part is yours: press play.',
      'This is a small test, not a benchmark. The prompts were written separately for each tool. ElevenLabs was one take per track and was asked for 75 seconds, so its shorter length is a request, not a limit. Match the volume before you judge: the loudness numbers below differ a lot between some of the tracks.',
    ],
    pairs: [
      {
        id: 'tavern',
        title: 'Dark fantasy tavern',
        asked: [
          ['Suno', 'Instrumental. Its own notes inside the file ask for a low drone and soft lute plucks, a fiddle melody over a steady frame drum, then a full folk ensemble with hurdy-gurdy swells.'],
          ['ElevenLabs', 'Instrumental, about 96 BPM, moody folk fiddle in a minor key, plucked lute, low hand drum, gentle drone, steady energy with no final ending so it can loop.'],
        ],
        tracks: [
          {
            who: 'Suno',
            mp3: 'music/suno-vs-elevenlabs/suno-tavern.mp3',
            size: '2.8 MB',
            downloads: [
              { label: 'Loop WAV (40 s)', file: 'music/suno-vs-elevenlabs/suno-tavern-loop.wav', size: '7.7 MB' },
              { label: 'Full WAV', file: 'music/suno-vs-elevenlabs/suno-tavern.wav', size: '22.8 MB' },
            ],
          },
          {
            who: 'ElevenLabs',
            mp3: 'music/suno-vs-elevenlabs/elevenlabs-tavern.mp3',
            size: '1.2 MB',
            downloads: [
              { label: 'Loop WAV (40 s)', file: 'music/suno-vs-elevenlabs/elevenlabs-tavern-loop.wav', size: '7.1 MB' },
            ],
          },
        ],
        rows: [
          ['Length', '1:58.6', '1:15.0'],
          ['File you hear above', 'MP3, 48 kHz, about 192 kbps', 'MP3, 44.1 kHz, 128 kbps'],
          ['Loudness (integrated)', '-14.9 LUFS', '-16.1 LUFS'],
          ['Loudness swing', '5.2 LU', '3.1 LU'],
          ['Loudest peak', '-2.3 dBFS', '-1.4 dBFS'],
          ['Tempo', '96.00 BPM, no drift at all', 'About 95.98 BPM, about 20 ms of drift over 60 s'],
          ['Start', 'Fades in over about 2.4 s', 'Starts instantly on a loud hit'],
          ['End', 'Fades out over about 5 s', 'Stops on a bar line with no fade'],
          ['Loop file', '16 bars, 40.0 s, WAV', '16 bars, 40.0 s, WAV'],
        ],
        hear: '',
      },
      {
        id: 'fighting',
        title: 'Fighting game stage theme',
        asked: [
          ['Suno', 'Instrumental. Its own notes inside the file ask for a drum fill into a guitar riff, tight drums, palm-muted guitars and pulsing strings, a chorus with soaring brass and lead guitar, a stripped break, a final chorus with a key lift, and a hard stop.'],
          ['ElevenLabs', 'Instrumental, about 140 BPM, punchy rock and orchestra blend: live drums, crunchy guitar riffs, staccato strings, bold brass, heroic but tense, no long intro and no fade-out ending so it can loop.'],
        ],
        tracks: [
          {
            who: 'Suno',
            mp3: 'music/suno-vs-elevenlabs/suno-fighting.mp3',
            size: '3.4 MB',
            downloads: [
              { label: 'Full WAV', file: 'music/suno-vs-elevenlabs/suno-fighting.wav', size: '28.8 MB' },
            ],
          },
          {
            who: 'ElevenLabs',
            mp3: 'music/suno-vs-elevenlabs/elevenlabs-fighting.mp3',
            size: '1.2 MB',
            downloads: [
              { label: 'Loop WAV (41 s)', file: 'music/suno-vs-elevenlabs/elevenlabs-fighting-loop.wav', size: '7.3 MB' },
            ],
          },
        ],
        rows: [
          ['Length', '2:30.0', '1:15.1'],
          ['File you hear above', 'MP3, 48 kHz, about 179 kbps', 'MP3, 44.1 kHz, 128 kbps'],
          ['Loudness (integrated)', '-16.3 LUFS', '-10.4 LUFS (about 6 LU louder)'],
          ['Loudness swing', '1.6 LU', '3.5 LU'],
          ['Loudest peak', '-5.5 dBFS', '0.0 dBFS (touches full scale)'],
          ['Tempo', 'Not measured', 'Checked earlier on the master: 140 BPM, no drift'],
          ['Start', 'Full level from the first moment', 'About 0.5 s of silence, then full level'],
          ['End', 'Full level, then a sharp drop over the last 2 s, with 0.9 s of silence at the very end', 'Dies away over about the last 4 s, ending in 1.4 s of silence'],
          ['Loop file', 'None made yet', '24 bars, 41.1 s, WAV'],
        ],
        hear: '',
      },
      {
        id: 'menu',
        title: 'Menu music',
        asked: [
          ['Suno', 'Instrumental. Its own notes inside the file ask for a wide airy pad and a slow shimmering arpeggio, a soft pulse with light piano notes, a lifting synth melody, a gentle pads-only break and a fade to pad.'],
          ['ElevenLabs', 'Instrumental, airy and minimalist ambient electronica, about 90 BPM: slow breathing synth pads, tiny glitchy clicks, a sparse light piano melody, hopeful and floating, gentle start and end for a looping menu.'],
        ],
        tracks: [
          {
            who: 'Suno',
            mp3: 'music/suno-vs-elevenlabs/suno-menu.mp3',
            size: '3.2 MB',
            downloads: [
              { label: 'Full WAV', file: 'music/suno-vs-elevenlabs/suno-menu.wav', size: '24.5 MB' },
            ],
          },
          {
            who: 'ElevenLabs',
            mp3: 'music/suno-vs-elevenlabs/elevenlabs-menu.mp3',
            size: '1.2 MB',
            downloads: [],
          },
        ],
        rows: [
          ['Length', '2:07.6', '1:15.0'],
          ['File you hear above', 'MP3, 48 kHz, about 197 kbps', 'MP3, 44.1 kHz, 128 kbps'],
          ['Loudness (integrated)', '-14.4 LUFS', '-17.4 LUFS'],
          ['Loudness swing', '9.5 LU', '17.9 LU (a very big swing)'],
          ['Loudest peak', '-2.9 dBFS', '-1.2 dBFS'],
          ['Tempo', 'Not measured', 'Not measured (90 BPM was requested)'],
          ['Start', 'Fades in over about 2.7 s', 'About 5.6 s of near silence, then a slow build to full level at about 20 s'],
          ['End', 'Eases out over about 5 s', 'About 5 s of silence at the end'],
          ['Loop file', 'None made yet', 'None made yet'],
        ],
        hear: '',
      },
    ],
    takeaways: [
      'Length: Suno chose 2 to 2.5 minutes with an intro and an outro. ElevenLabs gave exactly the 75 seconds that were asked for.',
      'Fades: the Suno tavern and menu tracks fade in and out, so a game that wants a loop has to cut one from the middle. The ElevenLabs tavern has no fades at all, but its end and start do not match up either, so it needed a crossfaded loop too.',
      'Volume: the ElevenLabs fighting track is about 6 LU louder than the Suno one, and the ElevenLabs menu is the quietest and swings the most. Level them before comparing by ear.',
      'Files: the Suno WAV files are 23 to 29 MB each and the MP3 versions are about 3 MB. For the tavern, the WAV and the MP3 have exactly the same number of samples.',
      'Hidden extras: the Suno files carry a "made with suno" tag and a link to the song page. The Suno MP3s also carry cover art and embedded provenance data (C2PA). The ElevenLabs files carry no tags, but only because they were stripped afterwards, so that says nothing about ElevenLabs itself.',
      'Loops: the WAV loops were cut from the generated tracks by hand-built code, not by either tool: whole bars with a half-bar crossfade, checked for clicks with numbers only. The seam check was never listened to.',
    ],
    method: [
      'Loudness, swing and peaks: EBU R128 measurement with ffmpeg on the MP3 files you hear above. LU is the loudness swing (loudness range), LUFS is integrated loudness.',
      'Fades and silence: the volume of each track in 0.1 second slices. A fade is the time to reach within 6 dB of the track\'s normal level, silence is anything below -50 dB.',
      'Tempo: for the tavern, and for the ElevenLabs fighting track, from an earlier check of the master files with beat tracking software. Where it says "Not measured", nobody checked.',
    ],
  },
];
