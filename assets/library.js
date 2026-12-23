// Everything on the site lives in this one list: browser games, PC downloads, mobile games
// and reads. Add an entry to LIBRARY and it shows up on the home page, in this order, with
// its tag. The first entry is the one you want people to see first.
//
// EVERY ENTRY
//   id        the link name, lowercase with dashes
//   tags      what it is, one or more of the TAGS below: ['browser'], ['pc'], ['mobile'],
//             ['read'], ['soon'], or a mix like ['pc', 'mobile']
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
//             (site paths start with 'assets/'). Add mini: a small silent copy (640x360) and the
//             home page plays it over the picture when the mouse rests on the game
//   gif, shots [{ src, alt }]                   gameplay gif and screenshots
//   file      where the PC zip lives INSIDE the download bucket (added to DOWNLOAD_BASE_URL)
//   ready     true once the zip is really uploaded. Until then the button stays switched off.
//   status    for a game that is not out: a line like 'Work in progress'. Use it with the
//             tag 'soon' and leave out file, play and mobile. The page then has no download at
//             all, just a "Coming soon" box.
//   mobile    phone downloads: [{ label: 'Get it on Android', href: 'https://...' }]
//   controls  rows of [action, keyboard, gamepad]. Leave [] to hide the table.
//   install   short steps (an array of strings)
//   notes     versions, newest first: [{ version, date, items: [], file, size }]. Give an
//             older version a `file` (a path in the bucket) and it gets its own download link.
//
// A READ (tags ['read']; its page is read/?i=<id>)
//   updated, about, intro, method, takeaways, and `pairs` (see Suno vs ElevenLabs)
//   For a picture comparison use these instead of pairs (see Human Generator vs MPFB):
//   looks     picture groups: [{ id, title, text, small, pics: [{ who, src, alt, note, link }] }]
//             small: true puts four in a row instead of two, narrow: true on a picture keeps it smaller
//   facts     { title, caption, cols: [two names], rows: [[label, left, right]] }
//   links     [{ title, items: [{ label, href, note }] }]
//   takeawaysTitle, methodTitle   change those two headings
//
// Picture and file paths are from the site root or the bucket root. Keep them relative
// (no leading slash).

// The tags, in the order the filter buttons show. A button only appears once something uses it.
export const TAGS = [
  { id: 'browser', label: 'Browser', filter: 'Browser games' },
  { id: 'pc', label: 'PC download', filter: 'PC downloads' },
  { id: 'mobile', label: 'Mobile', filter: 'Mobile games' },
  { id: 'soon', label: 'Coming soon', filter: 'Coming soon' },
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
    id: 'neon-racers',
    tags: ['soon'],
    status: 'Work in progress',
    title: 'Neon Racers',
    kind: 'Arcade racing',
    tagline: 'A retro neon night racer. 24 drivers, 3 worlds, one very smug frog.',
    about: [
      'Drop a coin and hit the road. Pick one of 24 drivers, each with their own car, and race three rivals through the city lights of Neon Harbor, the glowing mushrooms of Ribbit Bayou and the rainbow road of Frogstar Highway. Your rivals change every race.',
      'Hit the boost, paint the road with your light trail and listen to the other drivers brag, complain and make excuses over the radio while you pass them.',
      'In the Garage you can change the paint, underglow, boost flame, plates and wheels. And when you just want to cruise, Free Drive has a village, a big oval and a crowd of other drivers.',
    ],
    platform: 'Windows PC',
    engine: 'Godot 4.8',
    tile: 'assets/media/neon-racers/tile.webp',
    video: { src: 'assets/media/neon-racers/teaser.mp4', mini: 'assets/media/neon-racers/teaser-mini.mp4', poster: 'assets/media/neon-racers/tile.webp' },
    shots: [
      { src: 'assets/media/neon-racers/shot-1.webp', alt: 'Dan and Jax side by side on the rainbow road of Frogstar Highway' },
      { src: 'assets/media/neon-racers/shot-2.webp', alt: 'Three cars fighting for second place in Neon Harbor' },
      { src: 'assets/media/neon-racers/shot-3.webp', alt: 'Dan and Rocco door to door on a bend in Ribbit Bayou, between giant glowing mushrooms' },
      { src: 'assets/media/neon-racers/shot-4.webp', alt: 'The pack racing past neon planets on Frogstar Highway' },
      { src: 'assets/media/neon-racers/shot-5.webp', alt: 'An orange car squeezing past Dan in Ribbit Bayou' },
      { src: 'assets/media/neon-racers/shot-6.webp', alt: 'The driver select screen with all 24 drivers' },
      { src: 'assets/media/neon-racers/shot-7.webp', alt: 'The Garage, with paint, underglow and boost flame colors' },
      { src: 'assets/media/neon-racers/shot-8.webp', alt: 'Light trails under a neon gate in Neon Harbor' },
      { src: 'assets/media/neon-racers/shot-9.webp', alt: 'Cruising past Frog Plaza in Free Drive' },
    ],
    // Never add a download here until Matticus says so: this game is still a work in progress.
    controls: [
      ['Accelerate', 'W or Up arrow', 'Right trigger'],
      ['Brake and reverse', 'S or Down arrow', 'Left trigger'],
      ['Steer', 'A D or Left Right arrows', 'Left stick'],
      ['Boost', 'Space or Shift', 'A'],
      ['Back on the track', 'R', 'Y'],
      ['Pause', 'Esc', 'Start'],
    ],
  },
  {
    id: 'grid-defenders',
    tags: ['soon'],
    status: 'Work in progress',
    title: 'Grid Defenders',
    kind: 'Space shooter',
    tagline: 'Lead a squad of misfits against two alien armies. One of your wingmen is a goldfish.',
    about: [
      'You fly for the Grid, the squadron that stands between Earth and everything that wants to eat it. Dive off the Grid Defenders tower, race down the avenue and shoot your way through.',
      'Fly with Redline, the ace who has never been shot down and will not stop saying so. Zuzu, a grumpy goldfish in a fishbowl with cannons. And Byte, a very excited robot who is just happy to be here. They talk to you the whole way, and when something is on their tail they expect you to deal with it.',
      'On Earth you face the Vhorr Brood, a swarm of living ships led by the Hive Tyrant. On the Moon it is the Null Concord, black machines with red eyes that answer to the Arbiter. Buildings break when you shoot them, fly into them, or drop an enemy on them.',
    ],
    platform: 'Windows PC',
    engine: 'Godot 4.8',
    tile: 'assets/media/grid-defenders/tile.webp',
    video: { src: 'assets/media/grid-defenders/teaser.mp4', mini: 'assets/media/grid-defenders/teaser-mini.mp4', poster: 'assets/media/grid-defenders/tile.webp' },
    shots: [
      { src: 'assets/media/grid-defenders/shot-1.webp', alt: 'Redline blowing up a wave of Null Concord ships over the Moon, with Earth behind' },
      { src: 'assets/media/grid-defenders/shot-2.webp', alt: 'The Hive Tyrant, a giant winged alien queen, diving down a city street' },
      { src: 'assets/media/grid-defenders/shot-3.webp', alt: 'The squad fighting the Vhorr Brood between the skyscrapers' },
      { src: 'assets/media/grid-defenders/shot-4.webp', alt: 'Redline launching from the Grid Defenders tower' },
      { src: 'assets/media/grid-defenders/shot-5.webp', alt: 'A three-legged walker blocking the way across the craters' },
      { src: 'assets/media/grid-defenders/shot-6.webp', alt: 'The Arbiter boss waiting over a Moon base' },
      { src: 'assets/media/grid-defenders/shot-7.webp', alt: 'Redline shooting chunks out of a building' },
      { src: 'assets/media/grid-defenders/shot-8.webp', alt: 'The fight with the Hive Tyrant over the avenue' },
      { src: 'assets/media/grid-defenders/shot-9.webp', alt: 'Byte flying past a Moon base' },
    ],
    // Never add a download here until Matticus says so: this game is still a work in progress.
    controls: [
      ['Steer', 'W A S D or arrows', 'Left stick'],
      ['Fire', 'Space or J', 'A'],
      ['Boost', 'Shift or K', 'RB'],
      ['Brake', 'Ctrl or L', 'LB'],
      ['Barrel roll', 'Q and E', ''],
      ['Pause', 'Esc or P', 'Start'],
    ],
  },
  {
    id: 'the-marble-hunter',
    tags: ['pc'],
    title: 'The Marble Hunter',
    kind: 'Survival horror',
    tagline: 'Every night, the children wake up hungry. They want marbles. You are a marble.',
    about: [
      'You are a glass marble in Hollow Pines, a quiet little town at night. The babies are awake, they are as tall as a house, and they are hungry. Stay alive as long as you can.',
      'Pick one of 8 marbles, each with its own look and its own sprint trail, and the magic picks three rivals to run with you. One baby is awake at the start. A second one wakes up after a minute, and a third a minute later, in a different order every time.',
      'They grab, pounce, pound the ground, sweep their arms, throw giant toy blocks and crawl after you at full speed. Red marks show where it is about to land. Sprint out of the way, jump over the shockwave, and watch the town fall apart around you: houses, shops, trees and cars all break.',
      'Want the old days back? Beta Map in the menu is the original neighborhood from the first version. And if the opening scream is too much, Options can turn it down or off.',
    ],
    version: '0.2.0',
    released: '2026-12-22',
    platform: 'Windows 64-bit',
    engine: 'Godot 4.8',
    size: '116 MB',
    tile: 'assets/media/the-marble-hunter/tile.webp',
    video: { src: 'assets/media/the-marble-hunter/teaser.mp4', mini: 'assets/media/the-marble-hunter/teaser-mini.mp4', poster: 'assets/media/the-marble-hunter/tile.webp' },
    shots: [
      { src: 'assets/media/the-marble-hunter/shot-1.webp', alt: 'Four marbles racing down the street with all three giant babies right behind them' },
      { src: 'assets/media/the-marble-hunter/shot-2.webp', alt: 'Two minutes in, and all three babies are awake' },
      { src: 'assets/media/the-marble-hunter/shot-3.webp', alt: 'The marble select screen with 8 marbles' },
      { src: 'assets/media/the-marble-hunter/shot-4.webp', alt: 'A baby about to eat the marble it just caught' },
      { src: 'assets/media/the-marble-hunter/shot-5.webp', alt: 'A crawl charge: get out of the red lane' },
      { src: 'assets/media/the-marble-hunter/shot-6.webp', alt: 'A baby smashing through the shops on the town square' },
      { src: 'assets/media/the-marble-hunter/shot-7.webp', alt: 'A giant toy block about to land in the red circle' },
      { src: 'assets/media/the-marble-hunter/shot-8.webp', alt: 'Jumping over the shockwave of a ground pound' },
      { src: 'assets/media/the-marble-hunter/shot-9.webp', alt: 'The old manor on the hill in Hollow Pines' },
    ],
    file: 'games/the-marble-hunter/0.2.0/The-Marble-Hunter-0.2.0-win64.zip',
    ready: true,
    controls: [
      ['Roll', 'W A S D', 'Left stick'],
      ['Look around', 'Mouse or arrow keys', 'Right stick'],
      ['Short sprint', 'Shift', 'X or right trigger'],
      ['Jump', 'Space', 'A'],
      ['Pause', 'Esc', ''],
      ['Restart', 'R', ''],
    ],
    install: [
      'Download the zip and unzip it anywhere.',
      'Open the folder and double-click The Marble Hunter.exe.',
      'Windows may warn about an unknown publisher because the game is not code signed. Click More info, then Run anyway.',
    ],
    notes: [
      {
        version: '0.2.0',
        date: '2026-12-22',
        items: [
          'New town: Hollow Pines, twice the size, with houses, shops, a church and a manor that all break.',
          'Three giant babies instead of one monster. A new one wakes up every minute.',
          'Pick from 8 marbles, each with its own sprint trail.',
          'Sprint is on Shift now, and Space is a jump.',
          'New attacks: pounce, ground pound, arm sweep, toy block and crawl charge.',
          'New intro, menu, music and sounds, with an option for how loud the opening scream is.',
          'The original map is still there as Beta Map.',
        ],
      },
      { version: '0.1.0', date: '2026-12-17', items: ['First playable version.'] },
    ],
  },
  {
    id: 'human-makers',
    tags: ['read'],
    title: 'Human Generator vs MPFB',
    kind: 'Blender tools',
    tagline: 'Two Blender add-ons that make 3D people. One costs $128 for games, the other is free. Here is the difference in pictures.',
    tile: 'assets/media/human-makers/tile.webp',
    updated: '2026-12-23',
    about: [
      'Short version: Human Generator (also called HumGen3D) looks more real and does more of the work for you. MPFB is free, you can use its people in any game, and it already works in Godot 4.8. Try MPFB first, and pay for Human Generator when a game needs a big cast of realistic people.',
    ],
    intro: [
      'Only MPFB was really tested here. An AI assistant ran it in Blender 5.3.1 and made every MPFB picture on this page. Human Generator was not bought or run, so its side comes from its own website, store page and docs.',
    ],
    looks: [
      {
        id: 'face',
        title: 'The face',
        text: 'Look at the hair first. Human Generator grows real strands. The hair MPFB comes with is a molded shape with a picture of hair on it, so it looks like a helmet up close. Skin is closer than you might expect.',
        pics: [
          { who: 'Human Generator', src: 'assets/media/human-makers/humgen-face.webp', alt: 'A realistic young man with a thick black fringe, small smile and detailed skin, shown inside Blender', note: 'Their own demo picture, cropped from a screenshot of the Human Generator home page. The orange line and the video button are part of it.', link: { label: 'See it on humgen3d.com', href: 'https://humgen3d.com/' } },
          { who: 'MPFB', src: 'assets/media/human-makers/mpfb-face.webp', alt: 'A young man made in MPFB with smooth black molded hair, softer skin and simple lighting', note: 'Made for this page to match: same kind of person, framing and background. The hair was tinted black. Nothing was sculpted or repainted by hand.' },
        ],
      },
      {
        id: 'people',
        title: 'Five free people',
        text: 'All five are MPFB, changed with settings only: age, body, height, skin, hair and clothes. The clothes and hair are from the free starter set.',
        pics: [
          { src: 'assets/media/human-makers/mpfb-people.webp', alt: 'Five different MPFB people standing in a row: different ages, heights, skin tones, hair and clothes' },
        ],
      },
      {
        id: 'steps',
        title: 'How an MPFB person is built',
        text: 'Each step is something you add on top of the last one, so you can swap the hair or the shirt later.',
        small: true,
        pics: [
          { who: '1. Body', src: 'assets/media/human-makers/mpfb-step-1.webp', alt: 'A plain grey body with its mesh lines showing' },
          { who: '2. Skin and eyes', src: 'assets/media/human-makers/mpfb-step-2.webp', alt: 'The same body with skin, blue eyes and eyebrows, still bald' },
          { who: '3. Hair', src: 'assets/media/human-makers/mpfb-step-3.webp', alt: 'The same man with short slicked back dark hair' },
          { who: '4. Clothes', src: 'assets/media/human-makers/mpfb-step-4.webp', alt: 'The same man wearing a blue long sleeve shirt' },
        ],
      },
      {
        id: 'godot',
        title: 'The same guy inside Godot 4.8',
        text: 'This is a real Godot 4.8 screenshot, not a Blender picture. He came in as one .glb file with his clothes, textures and skeleton, and his arms and legs were posed by moving the bones in Godot.',
        pics: [
          { src: 'assets/media/human-makers/mpfb-godot.webp', alt: 'The MPFB man in a blue shirt and jeans, arms out, casting a shadow on the floor in Godot', narrow: true },
        ],
      },
    ],
    facts: {
      title: 'Side by side',
      caption: 'Checked on 2026-12-23. Prices and rules change, so read their pages before you buy.',
      cols: ['Human Generator', 'MPFB'],
      rows: [
        ['Price', '$68 personal or $128 commercial. One payment, one user.', 'Free'],
        ['Use in a game', 'Only with the $128 license. The $68 one does not cover games.', 'Yes, also in a game you sell'],
        ['Look', 'Realistic', 'Closer to a game character'],
        ['Hair', 'Real strands. Its game export turns them into flat hair cards.', 'Molded shapes in the starter set. More styles in free packs.'],
        ['Clothes, hair and poses', 'Included', 'Free packs you download separately. Some ask you to credit the maker.'],
        ['Blender version', 'Store page lists 3.6 to 5.2. The game export needs 4.0 or newer.', '4.2 or newer. It ran in 5.3.1 for this page.'],
        ['Getting into Godot', 'Its docs describe a one-file .glb export made for Godot. Not tested here.', 'Normal Blender .glb export. Tested, it works.'],
        ['Skeleton', 'Its docs say it is renamed to fit the engine you pick', 'Several to choose from. The game one used here has 53 bones.'],
        ['Putting the models on a public GitHub', 'Not allowed, even if you changed them', 'Fine for the CC0 (public domain) parts'],
        ['Trying it first', 'Free trial by email, without the game export', 'It is free anyway'],
      ],
    },
    takeawaysTitle: 'Which one to pick',
    takeaways: [
      'Learning, prototypes, background people or a retro looking game: MPFB. It costs nothing and you can always switch later.',
      'A realistic game with a big human cast: Human Generator, with the $128 license.',
      'Aliens, robots and goldfish: neither one. They only make humans.',
      'Already on Blender 5.3? Ask Human Generator if it is supported before you pay. The store page stopped at 5.2 when this was written.',
    ],
    methodTitle: 'How this was tested',
    method: [
      'MPFB was run from its public source code (version 2.0.18) in Blender 5.3.1. The version on the Blender extensions site may be a little older.',
      'The clothes, hair and skins are the MakeHuman starter assets, which are CC0. The copies used here have smaller textures than the official download, so the real ones can look a bit sharper up close.',
      'One thing to know before you export MPFB to a game: bake the body shape first (the "bake shapekeys" button). Skip it and the body snaps back to its default size while the clothes stay put, with the eyes floating above the head. That happened here on the first try.',
      'The finished man in Godot is 32,966 triangles with everything on, and 7,120 of those are teeth. That is fine for a main character and heavy for a crowd.',
    ],
    links: [
      {
        title: 'Human Generator',
        items: [
          { label: 'Website', href: 'https://humgen3d.com/' },
          { label: 'Prices', href: 'https://humgen3d.com/pricing' },
          { label: 'Store page with more pictures', href: 'https://superhivemarket.com/products/humgen3d' },
          { label: 'What each license allows', href: 'https://humgen3d.com/docs/faq/license-faq' },
          { label: 'Game export docs', href: 'https://humgen3d.com/docs/process' },
        ],
      },
      {
        title: 'MPFB',
        items: [
          { label: 'Get it for Blender', href: 'https://extensions.blender.org/add-ons/mpfb/' },
          { label: 'Free hair, clothes and skin packs', href: 'https://static.makehumancommunity.org/assets/assetpacks.html' },
          { label: 'Guides', href: 'https://static.makehumancommunity.org/mpfb/docs.html' },
          { label: 'License', href: 'https://static.makehumancommunity.org/about/license.html' },
          { label: 'Source code', href: 'https://github.com/makehumancommunity/mpfb2' },
        ],
      },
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
