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
//   For a guide with pictures and tables use these instead of pairs (see The 3D toolbox):
//   topLinks  link buttons right under the title: [{ title, items: [{ label, href }] }]
//   priceLinks  use it instead of topLinks to sort the links by cost:
//             [{ price: 'free' | 'half' | 'paid', text, groups: [{ title, items: [{ label, href, note }] }] }]
//   prices    { free: [], half: [], paid: [] } tool names, spelled as in the tables. Each one
//             then gets its price tag in every table, scorecard and tool box
//   sections  shown in this order. Each has id and title, plus any mix of:
//             text      one paragraph
//             pics      [{ who, src, alt, note, link }]. small: true on the section puts four in a
//                       row instead of two, narrow: true on a picture keeps it smaller. Add
//                       video: 'assets/....mp4' for a silent looping clip (src is its still)
//                       and shape: '4 / 3' if the clip is not 2 to 1. file: { src, label, size }
//                       adds a download button for a small file kept in the site
//             scores    { cols, rows } dots out of 5. Each row is [name, 'Tested' or 'Read',
//                       then one number from 1 to 5 per column]. Uses the section's caption
//             cards     [{ who, how, facts: [[label, text]] }] one box per tool
//             points    a list. steps: true on the section numbers it
//             cols, rows, caption   a table. Each row is [label, then one cell per column]
//   jump      true shows an "On this page" list for a long guide
//   links     more link buttons near the end, same shape as topLinks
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
    id: 'make-a-character',
    tags: ['read'],
    title: 'Make your own game character',
    kind: 'Beginner guide',
    tagline: 'From nothing to a person who walks around your own 3D world and talks to you. Every program is free, and no experience is needed.',
    tile: 'assets/media/make-a-character/tile.webp',
    updated: '2026-12-26',
    about: [
      'You make two things here. An NPC (non-player character), who stands in your world and says something when you walk up. And a PC (player character), who you steer yourself with the keyboard and mouse.',
    ],
    intro: [
      'The guide is split up by program. Each part has its own color, starts with the download buttons it needs, and has a bar at the top that always tells you which program you should be looking at.',
      'Follow it in order the first time and use the same file names, because the two scripts look for them. You can stop after any part and pick it up later.',
      'In the pictures, a gold ring marks what to click. Click a picture to see it large.',
    ],
    hero: { video: 'assets/media/make-a-character/walk-up.mp4', shape: '8 / 5', src: 'assets/media/make-a-character/walk-up.webp', alt: 'A man in a black hoodie walks up to another man on a grey floor. The words You should not be up here appear above the second man, who starts talking with his hands.', note: 'What you have at the end, running in Godot. The same person plays both roles here. The close-up at the end is an extra camera, the rest is exactly this guide.' },
    planTitle: 'The plan',
    parts: [
      {
        id: 'ready',
        program: 'No program yet',
        color: 'light',
        title: 'Get ready',
        text: 'Five minutes of setup that saves you an hour of searching for files later.',
        sections: [
          {
            id: 'need',
            title: 'What you need',
            blocks: [
              { points: [
                'A Windows, Mac or Linux computer. A phone or tablet will not work for this.',
                'Google Chrome or Microsoft Edge, because the character editor runs inside the browser.',
                'About 2 GB of free space, to be comfortable.',
                'A mouse. You can do it on a laptop touchpad, but looking around in 3D is much nicer with a mouse wheel.',
              ] },
              { get: [
                { label: 'Get Chrome', href: 'https://www.google.com/chrome/' },
              ] },
            ],
          },
          {
            id: 'folder',
            title: 'Make one folder for everything',
            blocks: [
              { steps: [
                'Make a folder on your desktop called `My First Character`.',
                'Put every file you download in this guide in there. When a step says "your folder", it means this one.',
              ] },
            ],
          },
          {
            id: 'words',
            title: 'Seven words you will keep seeing',
            blocks: [
              { caption: 'You do not have to learn these. Come back when one shows up.', cols: ['What it means'], rows: [
                ['NPC', 'Non-player character. Everyone in a game that the computer controls.'],
                ['PC', 'Player character. The one you control. (Yes, it is also the word for your computer.)'],
                ['Mesh', 'The shape of a 3D thing, like the skin of a balloon. Your person is a few meshes: body, hair, hoodie, shoes.'],
                ['Skeleton', 'Invisible bones inside the mesh. Move a bone and the mesh follows.'],
                ['Animation', 'A recording of bones moving, such as walking. It can be played on any skeleton that matches.'],
                ['GLB', 'The file type we use for 3D people. One file holds the shape, the skeleton and the colors.'],
                ['Node and scene', 'In Godot everything is a node (a light, a person, a floor). A scene is a group of nodes saved as one file.'],
              ] },
            ],
          },
        ],
      },
      {
        id: 'humanoit',
        program: 'Humanoit',
        price: 'free',
        color: 'pink',
        title: 'Make the person',
        text: 'Humanoit is a character editor that runs in your browser. You start with a finished human and change the body, face, hair and clothes with sliders.',
        get: [
          { label: 'Open Humanoit', href: 'https://humanoit.dev/' },
          { label: 'Its source code and help', href: 'https://github.com/azakhary/humanoit' },
        ],
        getNote: 'Nothing to install. The first time it downloads about 80 MB of body parts, so give it a minute. Written with version 1.3.',
        sections: [
          {
            id: 'h-open',
            title: 'Open it and pick a starting body',
            blocks: [
              { steps: [
                'Open Humanoit in Chrome or Edge and wait for the start screen.',
                'Click **Explore Templates**.',
                'Pick **Evan** for a man or **Petite** for a woman, and click **Open**.',
              ] },
              { pics: [
                { narrow: true, src: 'assets/media/make-a-character/h-start.webp', alt: 'Humanoit start screen with Explore Templates and Evan ringed in gold', note: 'New Project also works, but it always starts with Petite.' },
              ] },
              { text: 'This is the whole editor. On the far left are the tabs, from top to bottom: Presets, Body, Face, Eyes, Hair, Hands, Feet, Style, Clothing, Pose, Dynamics, Animation. Next to them are the sliders for the tab you picked. In the middle is your person.' },
              { pics: [
                { src: 'assets/media/make-a-character/h-evan.webp', alt: 'The Humanoit editor with the Body tab open and Evan standing in a plain white undersuit', note: 'Evan, 181 cm, before any changes. The white suit is underwear, clothes come later.' },
              ] },
              { tip: 'Drag in the middle to turn the person, and use the mouse wheel to zoom. Undo is Ctrl+Z, or the bent arrow at the top. You cannot break anything, so try sliders.' },
            ],
          },
          {
            id: 'h-body',
            title: 'Shape the body',
            blocks: [
              { steps: [
                'Click the **Body** tab, then **Params**.',
                'Open **Global**. The four sliders that matter most are there: **Masculine/Feminine**, **Muscularity**, **Fat** and **Height**.',
                'Move them a little at a time and turn the person around after each change.',
              ] },
              { caption: 'A recipe that gives a normal looking man. It is the person in the pictures.', cols: ['Set it to', 'What it does'], rows: [
                ['Masculine/Feminine', '-1.70', 'Minus is more masculine, plus is more feminine.'],
                ['Muscularity', '0.80', 'A bit fit. 2 is a bodybuilder.'],
                ['Fat', '-0.90', 'Lean. Around 0 is average.'],
                ['Height', '183', 'In centimeters.'],
              ] },
              { tip: 'Stay away from the ends of the sliders. Real people live in the middle, and extreme numbers are the main reason a body looks strange.' },
            ],
          },
          {
            id: 'h-face',
            title: 'Change the face',
            blocks: [
              { steps: [
                'Click the **Face** tab, then **Transform**. The camera jumps to the head and dots appear on it.',
                'Leave **Symmetry** ticked, so both sides change together.',
                'Drag a dot, or pick a part in the list (Nose for example) and use the **Position** and **Scale** sliders.',
                'For the eyes, brows and lashes there is more in the **Eyes** and **Hair** tabs.',
              ] },
              { pics: [
                { src: 'assets/media/make-a-character/h-face.webp', alt: 'The Face tab with Transform ringed in gold and white dots on the face of the character', note: 'The nose made 12% bigger with Scale. Small changes like this are enough to turn Evan into someone else.' },
              ] },
            ],
          },
          {
            id: 'h-hair',
            title: 'Give him hair',
            blocks: [
              { steps: [
                'Click the **Hair** tab, then **Hairstyle** and **Library**.',
                'Open the list under **Procedural hairstyles**, choose a cut and click **Apply cut**.',
                'Click **Edit hairstyle** if you want to change its length.',
              ] },
              { points: [
                '**Bob, made shorter** (length around 62) looks best on a man. It is the cut in the pictures.',
                '**Waves, Curls, Layered lob, Ponytail and Braid** are the ones to try for a woman.',
                '**Crew cut, Buzz cut and Slicked back** have a hard edge at the forehead. A beanie from the Clothing tab hides it.',
                'A **beard** shows in Humanoit but is left out of the game file, unless you set Facial hair output to Bake onto skin.',
              ] },
            ],
          },
          {
            id: 'h-clothes',
            title: 'Put clothes on',
            blocks: [
              { steps: [
                'Click the **Clothing** tab, then **Library**.',
                'Scroll past the full outfits to the single pieces, and click the plus on the one you want. It lands on your person.',
                'Go back to **Library** for each new piece. Add a top, trousers and shoes.',
              ] },
              { pics: [
                { src: 'assets/media/make-a-character/h-clothes.webp', alt: 'The Clothing tab with Library ringed in gold, showing outfits and single garments', note: 'The outfits at the top replace everything he is wearing. The single pieces below stack on top of each other.' },
              ] },
              { text: 'Which piece you pick matters more than any slider. Most of the wardrobe was made with a woman in mind, so on a man these are the hits and misses:' },
              { small: true, pics: [
                { who: 'Works', src: 'assets/media/make-a-character/c-gmSlouch.webp', alt: 'Man in a dark chunky knit sweater and cargo jeans', note: 'Slouch knit. The Washed hoodie is just as safe.' },
                { who: 'Works', src: 'assets/media/make-a-character/c-layer.webp', alt: 'Man in a leather jacket over a band shirt', note: 'Onyx moto jacket. Always put a tee under it.' },
                { who: 'Too short', src: 'assets/media/make-a-character/c-gmTour.webp', alt: 'Man in a band shirt that ends above his belly', note: 'Tour tee. It is a crop top, even at Length 115.' },
                { who: 'Falls off', src: 'assets/media/make-a-character/c-gmPlum.webp', alt: 'Man with an open flannel shirt sliding off both shoulders', note: 'Plum flannel slides off the shoulders.' },
              ] },
              { tip: 'Skip Draft classic trousers for now. Without an extra cloth program they come out flat and stiff. Cargo jeans look right straight away.' },
            ],
          },
          {
            id: 'h-sliders',
            title: 'Make the clothes fit better with sliders',
            blocks: [
              { steps: [
                'In the **Clothing** tab go to **Outfit** and click a piece in the **Layers** list.',
                'Choose **Fit**. Leave the list above it on **Whole**, or pick one area such as Sleeves or Hood.',
                'Move **Ease** (how loose it is) and **Length** (how long it is).',
                'Turn the person around and look at the waist, the neck and the ankles. **Reset garment** puts it back.',
              ] },
              { pics: [
                { src: 'assets/media/make-a-character/h-hoodie.webp', alt: 'The Outfit tab with the Ease and Length sliders ringed in gold and a man wearing a black hoodie', note: 'Ease and Length, the two sliders you will use the most.' },
              ] },
              { small: true, pics: [
                { who: 'Jeans, Ease -8', src: 'assets/media/make-a-character/c-jm8.webp', alt: 'Man in slightly narrower cargo jeans', note: 'As tight as they go.' },
                { who: 'Jeans, Ease 36', src: 'assets/media/make-a-character/c-j36.webp', alt: 'Man in very wide cargo jeans', note: 'Clearly baggier.' },
                { who: 'Hoodie, Ease -5', src: 'assets/media/make-a-character/c-hm5.webp', alt: 'Man in a black hoodie', note: 'Now compare it with the next one.' },
                { who: 'Hoodie, Ease 16', src: 'assets/media/make-a-character/c-h16.webp', alt: 'Man in a black hoodie that is only a little wider', note: 'You have to look for the difference.' },
              ] },
              { points: [
                'Be realistic about it: the sliders fine-tune a piece, they do not turn it into a different one. If it looks wrong, try another piece first.',
                '**Length** does more than Ease. Around 108 to 115 closes a gap between a top and the trousers. Trousers at 80 show the whole shoe.',
                'Clothes follow the body. Change the weight or muscles afterwards and the clothes come along.',
                'These sliders only work on Humanoit\'s own clothes. Clothes you import yourself get no fit sliders.',
              ] },
            ],
          },
          {
            id: 'h-export',
            title: 'Save it, then export it for the game',
            blocks: [
              { steps: [
                'Click the **save** icon at the top. This is the version you can keep editing later.',
                'Click the orange **Export** button.',
                'Find **Game bone names** and change it from Mixamo to **Godot Humanoid**. This is the one setting people miss, and it saves a lot of work in Godot.',
                'Leave the rest alone and click **Game-ready GLB**.',
                'You now see the terms for using the character. Read them, and agree if you are fine with them. The download starts after that.',
                'Rename the file to `guard.glb` and move it to your folder.',
              ] },
              { pics: [
                { narrow: true, src: 'assets/media/make-a-character/h-export.webp', alt: 'The export window with Game bone names set to Godot Humanoid and Game-ready GLB, both ringed in gold', note: 'Game-ready GLB has a skeleton that can move. Rigged model is frozen in the pose you see on screen.' },
                { who: 'The finished person', narrow: true, src: 'assets/media/make-a-character/h-done.webp', alt: 'Finished man with brown hair, black hoodie, cargo jeans and black and white sneakers', note: 'Evan with the recipe above, a short Bob, Washed hoodie, Cargo jeans and Canvas high-tops.' },
              ] },
              { tip: 'The file is big, about 90 MB for one dressed person. That is fine for a few people in a scene. For a whole crowd, use the simple people in the asset library in part 6.' },
            ],
          },
        ],
      },
      {
        id: 'moves',
        program: 'Quaternius (a download)',
        price: 'half',
        color: 'green',
        title: 'Get the moves',
        text: 'Your person has bones but does not know how to stand, walk or talk. Quaternius gives away a pack of ready-made animations, and the free version has all we need.',
        get: [
          { label: 'Get the animations', href: 'https://quaternius.itch.io/universal-animation-library' },
        ],
        getNote: 'Universal Animation Library, the Standard version. Free, 15 MB, and free to use in anything you make, no credit needed. The paid versions have more moves. You do not need them.',
        sections: [
          {
            id: 'm-download',
            title: 'Download and unzip',
            blocks: [
              { steps: [
                'Open the page and click **Download Now**.',
                'It asks for a price. Click **No thanks, just take me to the downloads**.',
                'Download the file with **Standard** in its name.',
                'Right click the zip and choose **Extract All** (on a Mac, double click it).',
                'Open the folder `Unreal-Godot` inside and find `UAL1_Standard.glb`. Copy that file to your folder. You can ignore everything else.',
              ] },
              { text: 'You should now have two files in your folder: `guard.glb` (the person) and `UAL1_Standard.glb` (the moves).' },
              { points: [
                'What is in it: stand, talk, walk, jog, sprint, jump, crouch, sit, dance, push, punch, roll, swim, drive, pick something up, use a sword or a pistol, and fall over.',
              ] },
            ],
          },
        ],
      },
      {
        id: 'godot',
        program: 'Godot',
        price: 'free',
        color: 'blue',
        title: 'Build the world and the NPC',
        text: 'Godot is the program that makes it a game. It is completely free, also if you sell what you make.',
        get: [
          { label: 'Download Godot', href: 'https://godotengine.org/download/' },
          { label: 'Official beginner lessons', href: 'https://docs.godotengine.org/en/stable/getting_started/introduction/index.html' },
        ],
        getNote: 'Take the normal version, not the one that says .NET. Written with Godot 4.8. In another version some buttons may sit somewhere else.',
        sections: [
          {
            id: 'g-project',
            title: 'Install it and make a project',
            blocks: [
              { steps: [
                'Download Godot and unzip it. There is no installer: the file inside is the program. Move it somewhere you can find it and double click it.',
                'Click **Create**.',
                'Type a name, such as `My First NPC`, and choose where to keep it.',
                'Leave it on **Forward+** and click **Create**.',
              ] },
              { pics: [
                { narrow: true, src: 'assets/media/make-a-character/g-create.webp', alt: 'The Create New Project window in Godot with the name My First NPC and Forward+ chosen', note: 'Your project path will look different. If Godot will not start or shows a black window on an old computer, choose Compatibility here.' },
              ] },
            ],
          },
          {
            id: 'g-window',
            title: 'Know your way around the window',
            blocks: [
              { pics: [
                { src: 'assets/media/make-a-character/g-window.webp', alt: 'The Godot editor with a scene list top left, files bottom left, a 3D view in the middle and the Inspector on the right', note: 'It looks like a cockpit. You only need four areas.' },
              ] },
              { caption: 'The four areas', cols: ['Where', 'What it is for'], rows: [
                ['Scene', 'Top left', 'The list of everything in your world.'],
                ['FileSystem', 'Bottom left', 'The files in your project.'],
                ['The 3D view', 'Middle', 'Your world. Hold the middle mouse button to turn, use the wheel to zoom, and press F to jump to what you selected.'],
                ['Inspector', 'Right', 'All settings of the thing you clicked.'],
              ] },
              { tip: 'Four things you will do all the time: the plus button above the Scene list adds something. F2 renames it. Ctrl+S saves. Ctrl+Z undoes.' },
            ],
          },
          {
            id: 'g-floor',
            title: 'Make a floor and a sky',
            blocks: [
              { steps: [
                'In the Scene list, click **3D Scene**. Press F2 and name it `Level`.',
                'Click the **plus** above the list. Search for `CSGBox3D` (a simple box) and click **Create**. Rename it `Floor`.',
              ] },
              { pics: [
                { narrow: true, src: 'assets/media/make-a-character/g-addnode.webp', alt: 'The Create New Node window with CSGBox3D typed in the search field, and the Create button ringed in gold', note: 'You add every new thing this way: plus, search, Create.' },
              ] },
              { steps: [
                'In the Inspector set **Size** to x `20`, y `0.2`, z `20`, and tick **Use Collision**. Without that tick you fall through it.',
                'Open **Transform** and set **Position** y to `-0.1`, so the top of the floor is exactly at zero.',
                'Next to **Material**, click the small arrow and choose **New StandardMaterial3D**. Click it, open **Albedo** and pick a grey. A white floor is blinding.',
                'Above the 3D view, next to the sun and globe icons, click the small arrow. Click **Add Sun to Scene**. Click the arrow again and click **Add Environment to Scene**. That is your sky.',
              ] },
              { pics: [
                { src: 'assets/media/make-a-character/g-sun.webp', alt: 'The sun and sky pop-up in Godot with the arrow, Add Sun to Scene and Add Environment to Scene ringed in gold' },
              ] },
              { steps: [
                'Click **DirectionalLight3D** (the sun) in the list. Under Transform set **Rotation** x to `-45` and y to `30`, so it shines on your person\'s face.',
                'Press Ctrl+S and save it as `level.tscn`.',
              ] },
            ],
          },
          {
            id: 'g-person',
            title: 'Bring in the person',
            blocks: [
              { steps: [
                'In FileSystem, right click `res://`, choose **Create New** and then **Folder**. Make one called `people` and one called `moves`.',
                'Drag `guard.glb` from your folder on the desktop onto the `people` folder in Godot, and wait for the loading bar. Lots of pictures appear next to it. Those are his skin and clothes, leave them there.',
                'Double click `guard.glb`. A window opens with your person in it.',
                'In the list on the left, click **Skeleton3D**. You see his bones.',
                'On the right, under **Retarget**, click the arrow next to **Bone Map** and choose **New BoneMap**. Click the BoneMap to open it.',
                'Click the arrow next to **Profile** and choose **New SkeletonProfileHumanoid**.',
              ] },
              { pics: [
                { src: 'assets/media/make-a-character/g-bones.webp', alt: 'The Advanced Import window with Skeleton3D ringed in gold, the skeleton drawn over the man, and a body drawing with green dots on the right', note: 'All dots green means Godot found every bone. That is the Godot Humanoid setting from the export paying off.' },
                { src: 'assets/media/make-a-character/g-profile.webp', alt: 'The Profile menu with SkeletonProfileHumanoid ringed in gold', note: 'Look twice here. The plain SkeletonProfile above it is the wrong one and leaves you with an empty black box.' },
              ] },
              { tip: 'Do not click Reimport yet. The next section happens in the same window.' },
            ],
          },
          {
            id: 'g-arms',
            title: 'Fix the arms before they go wrong',
            blocks: [
              { text: 'Your person was saved with his arms hanging down. Godot expects them straight out to the sides. If you skip this, his arms fold into his own body.' },
              { pics: [
                { who: 'Without this step', src: 'assets/media/make-a-character/arms-bad.webp', alt: 'Man in a hoodie whose arms disappear into his chest, with only a bit of hand sticking out' },
                { who: 'With this step', src: 'assets/media/make-a-character/arms-good.webp', alt: 'The same man talking with both hands in front of him' },
              ] },
              { steps: [
                'Still in that window with **Skeleton3D** selected, scroll down on the right to **Rest Fixer**, and below it **Fix Silhouette**.',
                'Tick **Enable**.',
                'Click the button next to **Filter** and set **Size** to `4`. Fill in these four names, exactly like this: `LeftFoot`, `RightFoot`, `LeftToes`, `RightToes`. That leaves the feet alone. Otherwise his toes point up.',
                'Now click **Reimport**.',
              ] },
              { pics: [
                { src: 'assets/media/make-a-character/g-arms.webp', alt: 'The Fix Silhouette settings ringed in gold, with Enable ticked and four bone names in the Filter list' },
              ] },
            ],
          },
          {
            id: 'g-moves',
            title: 'Bring in the moves',
            blocks: [
              { steps: [
                'Drag `UAL1_Standard.glb` onto the `moves` folder in Godot.',
                'Click it once. At the top left, next to Scene, click the **Import** tab.',
                'Change **Import As** from Scene to **Animation Library** and click **Reimport**. If Godot asks whether that is fine, click **OK**.',
              ] },
              { pics: [
                { narrow: true, src: 'assets/media/make-a-character/g-importas.webp', alt: 'The Import tab with the Import As menu open and Animation Library ringed in gold' },
              ] },
              { steps: [
                'Double click `UAL1_Standard.glb`. You see a yellow dummy.',
                'Give it the same bone map as your person: **Skeleton3D**, then **New BoneMap**, then **New SkeletonProfileHumanoid**. All dots should be green again.',
                'Click **Reimport**. The dummy does not need the arm fix.',
              ] },
              { tip: 'Why the bone map twice? The dummy and your person use different names for their bones. The map gives both the same names, so a walk recorded for one works on the other.' },
            ],
          },
          {
            id: 'g-alive',
            title: 'Make him move',
            blocks: [
              { steps: [
                'In FileSystem, right click `guard.glb` and choose **New Inherited Scene**. This is your own copy that you can add things to.',
                'Click the top name in the Scene list, press F2 and call it `Guard`.',
              ] },
              { pics: [
                { narrow: true, src: 'assets/media/make-a-character/g-inherit.webp', alt: 'The right click menu on guard.glb with New Inherited Scene ringed in gold' },
              ] },
              { steps: [
                'With Guard selected, click the **plus** and add an `AnimationPlayer`. A panel opens at the bottom.',
                'In that panel click **Animation**, then **Manage Animations...**, then **Load Library**. Choose `UAL1_Standard.glb` in the `moves` folder, and click **OK**.',
              ] },
              { pics: [
                { narrow: true, src: 'assets/media/make-a-character/g-library.webp', alt: 'The Edit Animation Libraries window with Load Library ringed in gold' },
              ] },
              { steps: [
                'Click the empty list in the panel and pick **UAL1_Standard/Idle**. Press the play button. He breathes!',
                'Click the small **autoplay** icon right next to that list, so he starts doing this by himself in the game.',
                'Try some others. Then go back to Idle and press Ctrl+S. Save it as `guard.tscn` in the main folder, not in `people`.',
              ] },
            ],
          },
          {
            id: 'g-npc',
            title: 'Turn him into an NPC',
            blocks: [
              { text: 'An NPC is your person plus three things: something solid so you cannot walk through him, an invisible bubble that notices you, and the words above his head.' },
              { steps: [
                'In the menu at the top choose **Scene**, then **New Scene**. Click **Other Node**, search `StaticBody3D`, and click **Create**. Rename it `NPC`.',
                'Click the **chain** icon next to the plus and choose `guard.tscn`. Your person is now inside the NPC, with the name `Guard`.',
                'Select **NPC** and add a `CollisionShape3D`. In the Inspector click the arrow next to **Shape** and pick **New CapsuleShape3D**. Click the capsule and set **Radius** to `0.3` and **Height** to `1.8`. Then set **Position** y to `0.9`.',
              ] },
              { pics: [
                { narrow: true, src: 'assets/media/make-a-character/g-shape.webp', alt: 'The Shape menu of a CollisionShape3D with CapsuleShape3D ringed in gold', note: 'The capsule is what you bump into. SphereShape3D, for the bubble, is in the same menu.' },
              ] },
              { steps: [
                'Select **NPC** again and add an `Area3D`. Rename it `TalkZone`.',
                'With **TalkZone** selected add another `CollisionShape3D`. Give this one a **New SphereShape3D** with **Radius** `2.5`. That is the bubble: 2.5 meters around him.',
                'Select **NPC** again and add a `Label3D`. Set **Position** y to `2.1`. Type `Hello` in **Text**. Under **Flags** set **Billboard** to **Enabled**, so the words always face you.',
                'Check your list against the picture. The names and what sits inside what have to match. Drag things in the list if they do not.',
                'Press Ctrl+S and save it as `npc.tscn`.',
              ] },
              { pics: [
                { src: 'assets/media/make-a-character/g-npc.webp', alt: 'The finished NPC scene: NPC with Guard, CollisionShape3D, TalkZone with its own CollisionShape3D, and Label3D. The man stands in a large thin bubble with Hello above his head', note: 'He stands with his arms out here because nothing is playing. In the game he uses the Idle you picked.' },
              ] },
            ],
          },
          {
            id: 'g-script',
            title: 'Your first script: make him talk',
            blocks: [
              { steps: [
                'Select **NPC** and click the **scroll with a plus** above the Scene list. Leave everything as it is and click **Create**.',
                'Delete what is in there and put this in. Typing it yourself teaches you more than copying it.',
              ] },
              { name: 'npc.gd', code: `extends StaticBody3D

# What this person says. You can change it in the Inspector.
@export var line := "You shouldn't be up here."

func _ready():
	$Label3D.text = line
	$Label3D.hide()
	$TalkZone.body_entered.connect(_on_body_entered)
	$TalkZone.body_exited.connect(_on_body_exited)

# Somebody walked into the bubble.
func _on_body_entered(body):
	if body.is_in_group("player"):
		$Label3D.show()
		$Guard/AnimationPlayer.play("UAL1_Standard/Idle_Talking", 0.3)

# Somebody walked away again.
func _on_body_exited(body):
	if body.is_in_group("player"):
		$Label3D.hide()
		$Guard/AnimationPlayer.play("UAL1_Standard/Idle", 0.3)` },
              { steps: [
                'Press Ctrl+S.',
                'Click **3D** at the top to get back to your world. Select **NPC**: the Inspector now has a box called **Line**. Change what he says there, no code needed.',
              ] },
              { text: 'What it says in plain words: when the game starts, hide the text. When the player steps into the bubble, show it and play the talking animation. When the player leaves, hide it and go back to standing.' },
              { tip: 'The spaces at the start of a line matter in Godot. They are made with the Tab key, and they show which lines belong together.' },
            ],
          },
        ],
      },
      {
        id: 'player',
        program: 'Godot',
        price: 'free',
        color: 'blue',
        title: 'Make the character you play',
        text: 'Same person, different job. An NPC stands still and waits. A PC listens to your keyboard and carries a camera behind them. It works with any person you make in Humanoit.',
        get: [
          { label: 'Download Godot', href: 'https://godotengine.org/download/' },
        ],
        getNote: 'The same Godot and the same project as part 4.',
        sections: [
          {
            id: 'p-scene',
            title: 'Build the player',
            blocks: [
              { steps: [
                'Choose **Scene**, **New Scene**, **Other Node**, and this time search `CharacterBody3D`. That is a body made for walking around. Rename it `Player`.',
                'Click the **chain** icon and add `guard.tscn`. Keep the name `Guard`. Set its **Rotation** y to `180`, so he starts with his back to you.',
                'Select **Player** and add a `CollisionShape3D` with a **New CapsuleShape3D**: Radius `0.3`, Height `1.8`, Position y `0.9`. Same as the NPC.',
                'Select **Player** and add a `Node3D`. Rename it `CameraArm` and set Position y to `1.5`. The camera swings around this point.',
                'With **CameraArm** selected add a `Camera3D`. Set Position x to `0.5` and z to `3`, and **Fov** to `50`. Now it looks over his shoulder.',
              ] },
            ],
          },
          {
            id: 'p-group',
            title: 'Tell the game who the player is',
            blocks: [
              { steps: [
                'Select **Player**. On the right, next to Inspector and Signals, click the small arrows until you see the **Groups** tab, and open it.',
                'Click the **plus**, type `player` in small letters, and click **OK**.',
                'Press Ctrl+S and save it as `player.tscn`.',
              ] },
              { pics: [
                { narrow: true, src: 'assets/media/make-a-character/g-group.webp', alt: 'The Groups tab ringed in gold with the group player ticked', note: 'This is how the NPC knows it is you in his bubble, and not a chair.' },
              ] },
            ],
          },
          {
            id: 'p-script',
            title: 'The script that makes you walk',
            blocks: [
              { steps: [
                'Select **Player**, click the **scroll with a plus** and then **Create**.',
                'Replace what is in there with this, and press Ctrl+S.',
              ] },
              { name: 'player.gd', code: `extends CharacterBody3D

@export var walk_speed := 1.6
@export var run_speed := 4.0
@export var mouse_speed := 0.003

func _ready():
	# Hide the mouse pointer so moving the mouse turns the camera.
	Input.mouse_mode = Input.MOUSE_MODE_CAPTURED

func _unhandled_input(event):
	if event is InputEventMouseMotion:
		$CameraArm.rotation.y -= event.relative.x * mouse_speed
		$CameraArm.rotation.x -= event.relative.y * mouse_speed
		$CameraArm.rotation.x = clamp($CameraArm.rotation.x, -1.0, 0.3)
	# Esc gives you the mouse pointer back.
	if event.is_action_pressed("ui_cancel"):
		Input.mouse_mode = Input.MOUSE_MODE_VISIBLE

func _physics_process(delta):
	# 1. Which keys are down?
	var keys := Vector3.ZERO
	if Input.is_physical_key_pressed(KEY_W): keys.z -= 1
	if Input.is_physical_key_pressed(KEY_S): keys.z += 1
	if Input.is_physical_key_pressed(KEY_A): keys.x -= 1
	if Input.is_physical_key_pressed(KEY_D): keys.x += 1
	var running := Input.is_physical_key_pressed(KEY_SHIFT)

	# 2. Walk that way, as seen from the camera.
	var direction := keys.normalized().rotated(Vector3.UP, $CameraArm.rotation.y)
	var speed := run_speed if running else walk_speed
	velocity.x = direction.x * speed
	velocity.z = direction.z * speed
	if not is_on_floor():
		velocity += get_gravity() * delta
	move_and_slide()

	# 3. Play the animation that fits.
	var moves := $Guard/AnimationPlayer
	if direction == Vector3.ZERO:
		moves.play("UAL1_Standard/Idle", 0.2)
	else:
		var facing := atan2(direction.x, direction.z)
		$Guard.rotation.y = lerp_angle($Guard.rotation.y, facing, 10 * delta)
		if running:
			moves.play("UAL1_Standard/Jog_Fwd", 0.2)
		else:
			moves.play("UAL1_Standard/Walk", 0.2)` },
              { text: 'It does three things, many times a second: look at which keys are down, walk that way, and play the animation that fits. The numbers at the top are yours to play with. `walk_speed` is in meters per second.' },
            ],
          },
          {
            id: 'p-play',
            title: 'Put it all together and press Play',
            blocks: [
              { steps: [
                'Click the **level** tab above the 3D view, or double click `level.tscn`.',
                'Select **Level**, click the **chain** icon and add `npc.tscn`. Set its Position z to `-3`.',
                'Select **Level** again and add `player.tscn` the same way. Set its Position z to `3`.',
                'Press Ctrl+S, then the **play** button at the top right (or F5). The first time Godot asks for a main scene. Click **Select Current**.',
                'Walk with **W A S D**, look around with the mouse, hold **Shift** to run. **Esc** gives you your mouse back.',
              ] },
              { pics: [
                { src: 'assets/media/make-a-character/g-level.webp', alt: 'The level scene with WorldEnvironment, DirectionalLight3D, Floor, NPC and Player in the list' },
              ] },
              { text: 'Walk up to him. If he starts talking, you just made a game with two characters in it.' },
            ],
          },
          {
            id: 'p-next',
            title: 'What to try next',
            blocks: [
              { points: [
                '**A different player.** Make a second person in Humanoit and repeat "Bring in the person", "Fix the arms" and "Make him move" with the new file. Then use that scene in the player instead. Keep the node name `Guard`, or change it in the script too.',
                '**More NPCs.** Drag `npc.tscn` into the level a few times and give each one another Line.',
                '**Another mood.** Pick `Sitting_Idle` or `Dance` instead of Idle, in the panel and in the script.',
                '**A real room.** Swap the grey floor for walls and furniture from the asset library below.',
              ] },
            ],
          },
        ],
      },
      {
        id: 'assets',
        program: 'Websites',
        color: 'gold',
        title: 'The asset library',
        text: 'Free stuff to fill your world with, so you do not have to make everything yourself. Free ones come first in every list. Half free means there is a good free part, with paid extras next to it.',
        sections: [
          {
            id: 'a-list',
            title: 'Where to get people, clothes, hair, moves and props',
            blocks: [
              { library: [
                { title: 'People', items: [
                  { label: 'Humanoit', price: 'free', href: 'https://humanoit.dev/', note: 'Realistic. The editor from part 2, make as many as you like.' },
                  { label: 'Microsoft Rocketbox', price: 'free', href: 'https://github.com/microsoft/Microsoft-Rocketbox', note: '115 ready-made people, from nurses to businessmen, light enough for a crowd. They look a bit older.' },
                  { label: 'Kenney', price: 'free', href: 'https://kenney.nl/assets', note: 'Simple, blocky and cheerful. The easiest start for a cartoon game.' },
                  { label: 'MetaHuman', price: 'free', href: 'https://www.metahuman.com/', note: 'The most realistic, free until you earn $1 million a year. Made inside Unreal, so not a beginner route into Godot.' },
                  { label: 'Quaternius characters', price: 'half', href: 'https://quaternius.com/packs/universalbasecharacters.html', note: 'Clean cartoon bodies, made for the same animations you used here.' },
                  { label: 'KayKit', price: 'half', href: 'https://kaylousberg.itch.io/', note: 'Chunky knights, mages and skeletons that already move.' },
                ] },
                { title: 'Clothes', items: [
                  { label: 'MakeHuman clothes packs', price: 'free', href: 'https://static.makehumancommunity.org/assets/assetpacks.html', note: 'Shirts, trousers, suits and shoes. Need Blender to use them.' },
                  { label: 'Sketchfab', price: 'half', href: 'https://sketchfab.com/', note: 'Search for a jacket and tick Downloadable. Rules differ per model, and most free ones want a credit line.' },
                  { label: 'Fab', price: 'half', href: 'https://www.fab.com/', note: 'Epic\'s store. Set the price filter to free, and look for FBX or GLB in the file list.' },
                  { label: 'Quaternius outfits', price: 'half', href: 'https://quaternius.com/packs/modularcharacteroutfitsfantasy.html', note: 'Fantasy clothes that fit the Quaternius bodies.' },
                ] },
                { title: 'Hair', items: [
                  { label: 'Humanoit', price: 'free', href: 'https://humanoit.dev/', note: 'The cuts from part 2. By far the least work.' },
                  { label: 'MakeHuman hair packs', price: 'free', href: 'https://static.makehumancommunity.org/assets/assetpacks.html', note: 'On the same page as the clothes. Need Blender.' },
                  { label: 'Fab', price: 'half', href: 'https://www.fab.com/', note: 'Search for hair cards. Quality is high, but fitting it to a head is a job for later.' },
                ] },
                { title: 'Moves', items: [
                  { label: 'Mixamo', price: 'free', href: 'https://www.mixamo.com/', note: 'Thousands of moves with a preview. Needs a free Adobe account. Use them in your game, but do not share the loose files.' },
                  { label: 'Mesh2Motion', price: 'free', href: 'https://mesh2motion.org/', note: 'Also for animals and monsters.' },
                  { label: 'Free Character Animations', price: 'free', href: 'https://rancidmilk.itch.io/free-character-animations', note: 'Over 2,000 recordings of real people. Do not sell them on their own.' },
                  { label: 'Universal Animation Library 1', price: 'half', href: 'https://quaternius.itch.io/universal-animation-library', note: 'The one from part 3.' },
                  { label: 'Universal Animation Library 2', price: 'half', href: 'https://quaternius.itch.io/universal-animation-library-2', note: '42 more free moves: carrying, farming, climbing, a zombie walk. Goes in the same way as the first.' },
                ] },
                { title: 'Props, furniture and buildings', items: [
                  { label: 'Poly Haven', price: 'free', href: 'https://polyhaven.com/models', note: 'Realistic furniture, plants and tools. No credit needed.' },
                  { label: 'Kenney', price: 'free', href: 'https://kenney.nl/assets', note: 'Whole kits: city, furniture, food, space, castles. No credit needed.' },
                  { label: 'Poly Pizza', price: 'free', href: 'https://poly.pizza/', note: 'Search engine for simple models. The page shows if you need to credit someone.' },
                  { label: 'Google Scanned Objects', price: 'free', href: 'https://research.google/blog/scanned-objects-by-google-research-a-dataset-of-3d-scanned-common-household-items/', note: 'About 1,000 real things scanned in 3D: shoes, toys, mugs, bags. Credit Google.' },
                  { label: 'Quaternius', price: 'half', href: 'https://quaternius.com/', note: 'Big matching kits: villages, spaceships, nature, dungeons.' },
                  { label: 'itch.io free 3D assets', price: 'half', href: 'https://itch.io/game-assets/free/tag-3d', note: 'Huge and mixed. Good for finding a style you like.' },
                ] },
                { title: 'Textures and skies', items: [
                  { label: 'ambientCG', price: 'free', href: 'https://ambientcg.com/', note: 'Realistic floors, walls, wood and metal. No credit needed.' },
                  { label: 'Poly Haven', price: 'free', href: 'https://polyhaven.com/', note: 'Textures, plus skies that light your whole level.' },
                  { label: 'Screaming Brain Studios', price: 'free', href: 'https://screamingbrainstudios.itch.io/', note: 'Loads of retro and stylized textures. No credit needed.' },
                  { label: 'cgbookcase', price: 'free', href: 'https://www.cgbookcase.com/', note: 'About 580 realistic textures. No credit needed.' },
                ] },
              ] },
            ],
          },
          {
            id: 'a-license',
            title: 'May I use this? The license words',
            blocks: [
              { caption: 'Every download has a license. Check it before you publish a game.', cols: ['What you can do'], rows: [
                ['CC0', 'Anything, also sell it. No credit needed. The easiest kind.'],
                ['CC BY', 'Anything, also sell it, but you must name the maker in your credits.'],
                ['CC BY-NC', 'NC means non-commercial. Fine for a hobby, not for a game you sell.'],
                ['CC BY-SA', 'If you change it and share it, you have to share it under the same license.'],
                ['Royalty free', 'Use it in your game without paying again. Usually you may not pass on the loose file.'],
              ] },
              { tip: 'Keep a text file in your project with the name, link and license of everything you download. Doing it later is awful.', title: 'Do this from day one.' },
              { points: [
                'Your Humanoit person: the editor itself is open source, but the body, face and skeleton come from Epic and fall under the terms you agreed to at the export. Read those again before you sell a game, and do not put the character file up for others to download.',
              ] },
            ],
          },
        ],
      },
      {
        id: 'blender',
        program: 'Blender',
        price: 'free',
        color: 'orange',
        title: 'Optional: when a file will not open',
        text: 'You do not need Blender for your first character. It becomes useful when you download something that is not a GLB. Then it works as a translator.',
        get: [
          { label: 'Download Blender', href: 'https://www.blender.org/download/' },
        ],
        sections: [
          {
            id: 'b-convert',
            title: 'Turn an FBX or OBJ into a GLB',
            blocks: [
              { steps: [
                'Open Blender. Click the grey cube and press Delete.',
                'Choose **File**, **Import**, then the type of your file (FBX or Wavefront OBJ), and pick it.',
                'Everything grey? Press Z and choose **Material Preview** to see the colors.',
                'Choose **File**, **Export**, **glTF 2.0**. Leave the format on **glTF Binary (.glb)** and click **Export glTF 2.0**.',
                'Drag the new GLB into your Godot project, in a folder of its own.',
              ] },
            ],
          },
        ],
      },
      {
        id: 'help',
        program: 'Everything',
        color: 'light',
        title: 'When something looks wrong',
        text: 'Almost everybody runs into one of these. None of them means you have to start over.',
        sections: [
          {
            id: 'x-fixes',
            title: 'Find your problem',
            blocks: [
              { caption: 'What you see, and what fixes it', cols: ['Why', 'Fix'], rows: [
                ['His arms are inside his body', 'Fix Silhouette is off', 'Do "Fix the arms" again and click Reimport.'],
                ['His toes point up', 'The Filter list is empty or misspelled', 'Fill in LeftFoot, RightFoot, LeftToes, RightToes, with the capitals.'],
                ['Black box where the green dots should be', 'SkeletonProfile was picked', 'Choose SkeletonProfileHumanoid.'],
                ['Lots of red dots', 'Godot did not recognize the bone names', 'Export again from Humanoit with Game bone names on Godot Humanoid.'],
                ['He stands with his arms out in the game', 'No animation is playing', 'Open guard.tscn, choose Idle and click the autoplay icon.'],
                ['You fall through the floor', 'The floor is not solid', 'Tick Use Collision on Floor.'],
                ['You walk up and nothing happens', 'The NPC does not know who you are', 'Check that Player is in the group player, in small letters.'],
                ['Red text: node not found', 'A name does not match the script', 'Compare your Scene list with the pictures: Guard, TalkZone, Label3D, CameraArm.'],
                ['Red text: animation not found', 'The library has another name', 'It should say UAL1_Standard in the list. Check that you used the file with that name.'],
                ['Your mouse is gone', 'The game is holding it', 'Press Esc. F8 stops the game.'],
                ['The game is slow', 'These are heavy, realistic people', 'Use fewer of them, or a simple style from the asset library.'],
              ] },
              { tip: 'Still stuck? Read the first red line in the Output panel at the bottom of Godot. The last lines are often just a result of the first one.' },
            ],
          },
        ],
      },
    ],
    links: [
      {
        title: 'Keep learning',
        items: [
          { label: 'Your first 3D game, by Godot', href: 'https://docs.godotengine.org/en/stable/getting_started/first_3d_game/index.html' },
          { label: 'Retargeting in the Godot manual', href: 'https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/retargeting_3d_skeletons.html' },
        ],
      },
      {
        title: 'Also on this site',
        items: [
          { label: 'The 3D toolbox: every tool compared', href: '?i=human-makers' },
          { label: 'STL files and 3D printing', href: '?i=stl-files' },
        ],
      },
    ],
    methodTitle: 'How this was checked',
    method: [
      'The Humanoit steps were clicked through in version 1.3, up to the terms you see at the export. The Godot steps were done in Godot 4.8 from an empty project, and every picture comes from those two.',
      'The NPC and player scenes were put together as files, then opened and run in Godot. The menus used to build them were checked, but not every click was.',
      'The person in the Godot pictures was exported with Humanoit 1.2, one version earlier. If an export from 1.3 behaves differently, that has not been seen yet.',
      'Both scripts were run in the finished game: walking, running, stopping, the words showing and hiding, and the switch between animations all worked.',
      'The Blender part and the things in the asset library were not tested for this guide. Prices and licenses were looked up on December 26, 2026 or in the weeks before.',
    ],
  },
  {
    id: 'stl-files',
    tags: ['read'],
    title: 'STL files and 3D printing',
    kind: 'Beginner guide',
    tagline: 'What an STL file is, how it turns into a real object, and what it takes to print our own characters and ships.',
    tile: 'assets/media/stl-files/tile.webp',
    updated: '2026-12-23',
    jump: true,
    topLinks: [
      {
        title: 'Slicers for filament printers (free)',
        items: [
          { label: 'Bambu Studio', href: 'https://bambulab.com/en/download/studio' },
          { label: 'OrcaSlicer', href: 'https://github.com/OrcaSlicer/OrcaSlicer' },
          { label: 'PrusaSlicer', href: 'https://www.prusa3d.com/page/prusaslicer_424/' },
          { label: 'Cura', href: 'https://ultimaker.com/software/ultimaker-cura/' },
        ],
      },
      {
        title: 'Slicers for resin printers (free versions)',
        items: [
          { label: 'Lychee', href: 'https://lychee.co/' },
          { label: 'Chitubox', href: 'https://www.chitubox.com/' },
        ],
      },
      {
        title: 'Models to download',
        items: [
          { label: 'Printables', href: 'https://www.printables.com/' },
          { label: 'MakerWorld', href: 'https://makerworld.com/' },
          { label: 'Thingiverse', href: 'https://www.thingiverse.com/' },
          { label: 'MyMiniFactory', href: 'https://www.myminifactory.com/' },
        ],
      },
      {
        title: 'Print without a printer',
        items: [
          { label: 'JLC3DP', href: 'https://jlc3dp.com/' },
          { label: 'Craftcloud', href: 'https://craftcloud3d.com/' },
          { label: 'Treatstock', href: 'https://www.treatstock.com/' },
        ],
      },
    ],
    about: [
      'Short version: an STL file is only the shape of an object, saved as a pile of triangles. No color, no size unit, no skeleton. A free program called a slicer turns it into instructions, and the printer follows them one thin layer at a time.',
    ],
    intro: [
      'Yes, our own game models can be printed, but not straight out of the game. A game model only has to look right on a screen. A print has to be one solid thing that holds together.',
      'To prove it, Zuzu\'s fishbowl ship from Grid Defenders was turned into a print-ready STL for this page and run through a real slicer. Nothing has been printed yet, so the last step is still untested.',
    ],
    sections: [
      {
        id: 'what',
        title: 'What is inside an STL file',
        text: 'Triangles, and nothing else. Every surface is covered in flat triangles, and small ones look round from a distance. The format goes back to the 1980s and the first 3D printers, which is why nearly every 3D program and printer can read it.',
        pics: [
          { src: 'assets/media/stl-files/triangles.webp', alt: 'Close-up of an orange goldfish in a bowl-shaped ship, with white lines showing the triangles that cover every surface', note: 'Zuzu up close. The flat plate only needs a couple of triangles, his face needs hundreds. This picture uses about 1 in 8 of the real triangles so you can see them.' },
        ],
      },
      {
        id: 'lost',
        title: 'What an STL leaves behind',
        text: 'Saving as STL throws away the paint, the glass, the glow and the moving parts. Only the shape is left.',
        pics: [
          { who: 'In the game', src: 'assets/media/stl-files/game.webp', alt: 'Zuzu the goldfish in his glass fishbowl ship with striped orange and purple tentacles and glowing engine flames', note: 'Colors, clear glass, flames, bubbles, and a fish floating in mid-air.' },
          { who: 'As a print-ready STL', src: 'assets/media/stl-files/stl.webp', alt: 'The same ship in plain grey, with the bowl half full of solid water and a round stand underneath', note: 'Plain grey shape. The glass is gone, the water is now solid so the fish has something to sit in, and it got a stand.' },
        ],
      },
      {
        id: 'path',
        title: 'From file to real object',
        steps: true,
        points: [
          'Make or download a model, and save it as an STL.',
          'Open the STL in a slicer. Pick your printer and your material. Get the slicer from the links at the top, because copycat download sites exist.',
          'Set the size, turn it so it stands well, and switch on supports if parts hang in the air.',
          'Press Slice. The slicer cuts the model into hundreds of thin layers and shows how long it takes and how much plastic it uses.',
          'Look through the layers. This is where you spot a missing wall or a part that starts in mid-air.',
          'Send it to the printer. What gets sent is the slicer\'s instructions (called G-code), not the STL.',
        ],
      },
      {
        id: 'layers',
        title: 'Zuzu\'s ship, layer by layer',
        text: 'This is not a drawing of how it might look. It is every line of plastic the slicer planned, 392 layers of them. Orange is the ship. The grey trees are supports: a printer cannot print on thin air, so it grows them under the tentacles and you snap them off afterwards.',
        pics: [
          { who: 'Building up', video: 'assets/media/stl-files/layers.mp4', shape: '4 / 3', src: 'assets/media/stl-files/layers.webp', alt: 'The ship and its grey tree supports growing upward from the print bed, one layer at a time', note: 'Watch the middle as it fills: the inside is mostly hollow, held up by a honeycomb called infill. That saves plastic and hours.' },
          { who: 'Finished, supports still on', src: 'assets/media/stl-files/printed.webp', alt: 'The finished orange ship standing in a forest of grey tree-shaped supports', note: 'PrusaSlicer\'s estimate at 13 cm long: about 6 hours and 65 grams of plastic, supports included. That is around $1.30 of plastic at $20 a kilo.' },
        ],
      },
      {
        id: 'size',
        title: 'The size trap',
        text: 'An STL holds numbers but does not say if they are millimeters, inches or meters. Slicers read them as millimeters. Blender works in meters, so a ship that is 4.39 meters long in Blender comes out 4.39 millimeters long.',
        pics: [
          { src: 'assets/media/stl-files/size.webp', alt: 'A large orange ship on a print bed, with a gold coin and a tiny teal copy of the ship the size of a small bug', note: 'The teal bug is the real first export, untouched. The orange one is the same ship at the size we wanted. The coin is 4 cm wide.' },
        ],
        points: [
          'In Blender, shrink the model to the size you want to hold (10 cm is 0.1 m). Then set Scale to 1000 in the STL export window, which turns meters into millimeters.',
          'Check the size the slicer shows, every time. Some slicers notice a tiny model and offer to fix it.',
          'You can also just type the size you want in the slicer. Making it bigger or smaller loses nothing.',
        ],
      },
      {
        id: 'fixes',
        title: 'What had to be fixed on the ship',
        text: 'The same kinds of problems will show up on every model we made for a game.',
        caption: 'The first export compared with the print-ready one, measured by PrusaSlicer.',
        cols: ['Straight from the game', 'Print-ready'],
        rows: [
          ['Length', '4.39 mm', '133.7 mm'],
          ['Separate pieces', '251', '1'],
          ['Open edges (holes)', '184', '0'],
          ['Glass bowl', 'Would print as a solid ball, hiding the fish', 'Removed. The lower half became solid water'],
          ['Flames, glow and bubbles', 'Loose bits floating in the air', 'Removed'],
          ['Badge on the side', 'A flat picture with no thickness', 'Removed. Paint it on or use a sticker'],
          ['Four guns and four tail jets', 'Not really attached to the tentacles', 'Joined with a hidden plug'],
          ['Way to stand up', 'None, it flies', 'A round stand'],
        ],
      },
      {
        id: 'ours',
        title: 'How to print one of our characters or ships',
        text: 'Steps 2 to 6 are Blender work Claude can do with a script, which is how the ship was done. You pick the model, the pose and the size.',
        steps: true,
        points: [
          'Pick the pose. A print is a statue, so choose a pose that stands well, with both feet or one solid base on the ground.',
          'Freeze it. Lock the pose in and drop the skeleton, the face controls and the effects.',
          'Close it up. Clothes, hair and eyes are often thin open shells in a game model. They need thickness, and they need to touch the body.',
          'Fuse it. Blender\'s Voxel Remesh melts all the overlapping parts into one solid skin. Smaller voxels keep more detail.',
          'Check that it is still one piece. On the ship, a finer setting quietly cut off all four guns and tail jets, and only counting the pieces caught it.',
          'Add a base, shrink it to print size, and export the STL with Scale at 1000.',
          'Slice it and look through the layers before you print.',
          'Paint it, or print it in color. An STL has no color, so color printing needs a 3MF file instead.',
        ],
      },
      {
        id: 'who',
        title: 'Who would print well',
        text: 'Only Zuzu\'s ship was tested. The others are a judgment from how they are built.',
        cards: [
          { who: 'Zuzu\'s ship', how: 'Tested in a slicer', facts: [['Good', 'Chunky tentacles and a big solid middle'], ['Tricky', 'Needs a lot of supports'], ['Try', '13 cm long, filament']] },
          { who: 'Byte', how: 'Best first print', facts: [['Good', 'Boxy shapes, small and sturdy'], ['Tricky', 'The antenna is thin and will snap. Make it thicker, or use a piece of wire'], ['Try', '8 to 10 cm tall, filament']] },
          { who: 'Redline', how: 'Harder', facts: [['Good', 'Would make a great desk figure'], ['Tricky', 'Fingers, hair and loose clothing. At 10 cm tall, a finger is about 1 mm thick'], ['Try', '15 cm or taller in filament, or resin']] },
          { who: 'Fighter ships with thin wings', how: 'In between', facts: [['Good', 'Simple shapes, few small parts'], ['Tricky', 'Flat wings can bend or snap, and need more thickness'], ['Try', 'Print it standing on its tail or in two halves, then glue it']] },
        ],
      },
      {
        id: 'printers',
        title: 'Filament or resin',
        caption: 'The two kinds of printer people have at home.',
        cols: ['Filament (FDM)', 'Resin (SLA)'],
        rows: [
          ['How it works', 'Melts a plastic string and draws each layer', 'Hardens liquid resin with light, one layer at a time'],
          ['Best for', 'Ships, props, bigger figures, everyday things', 'Small figures with fine faces and fingers'],
          ['Thinnest wall to aim for', '1 mm', '0.2 mm, but go thicker on anything you will touch'],
          ['Layer lines', 'You can see them up close', 'Very hard to see'],
          ['Mess and safety', 'Easy. Give it fresh air. PLA plastic gives off less fumes than ABS or nylon', 'Liquid resin can irritate skin and lungs. Gloves, eye protection and good airflow every time, then a wash and a UV cure'],
          ['Rough price to start', 'Bambu Lab A1 mini: $219, on sale for $199 until January 5, 2027', 'About $410 to $465 with the wash station, resin and safety gear'],
          ['For a beginner', 'Start here', 'Later, if small detail really matters to you'],
        ],
      },
      {
        id: 'noprinter',
        title: 'No printer? Send the STL to someone',
        caption: 'One reviewer\'s real quotes for the same small plastic part, November 16, 2026, shipped inside the US.',
        cols: ['Total', 'What they got'],
        rows: [
          ['JLC3DP', '$9.02', 'Resin, made in China, 8 to 10 business days of shipping'],
          ['Treatstock', '$11.98', 'PLA plastic from one of its print shops, 5 to 7 days'],
          ['Craftcloud', '$23.84', 'PLA plastic, compares many print shops at once'],
        ],
        points: [
          'The quotes below are for a plain part 6 cm wide that uses about 28 grams. A figure can cost more, so upload your STL and see the price before you decide.',
          'JLC3DP also prints in full color, from about $5. That needs a file with color in it, not an STL.',
          'Many public libraries have a 3D printer and will print your file for a small fee or for free. Look up yours.',
          'For one or two prints a year, paying a service is cheaper than buying a printer.',
        ],
      },
      {
        id: 'formats',
        title: 'STL and the other file types',
        caption: 'Which file to save for which job.',
        cols: ['What it keeps', 'Use it for'],
        rows: [
          ['STL', 'Shape only', 'Printing in one color, and sharing with anyone'],
          ['3MF', 'Shape, real size, colors and print settings', 'Printing in color, or keeping your setup. The better choice when your slicer offers it'],
          ['OBJ', 'Shape, plus colors in extra files', 'Moving models between 3D programs'],
          ['STEP', 'Exact curves instead of triangles', 'Machine parts you want to edit later. Not for characters'],
          ['GLB', 'Shape, textures, skeleton and animation', 'Godot. Keep this one as your game file and make the STL from a copy'],
        ],
      },
      {
        id: 'claude',
        title: 'Let Claude design something printable',
        text: 'Claude has a new beta feature called 3D Builds. You describe an object, and it makes a model you can change, test and download as STL, 3MF or STEP.',
        points: [
          'It is for real objects: a stand for a ship, a dice tray, a wall hook, a box with a lid. It needs a Pro, Max or Ultra plan.',
          'For printing, download the 3MF. It keeps the colors and the print settings.',
          'You can also drop in an STL and ask for changes, like adding a base.',
          'It will not make weapons, props included, or copy characters somebody else owns.',
          'For our own characters, Blender is still the right tool. 3D Builds could make the stand.',
        ],
      },
      {
        id: 'coin',
        title: 'Practice file: print a coin',
        text: 'A real STL to try the whole path with. Download it, open it in a slicer and press Slice. You can do that without owning a printer.',
        pics: [
          { src: 'assets/media/stl-files/coin.webp', alt: 'A gold plastic coin with a raised star in the middle and a ring of small beads around the edge', narrow: true, note: '4 cm wide, flat on the back, no supports needed. The slicer says about 13 minutes and 4 grams of plastic.', file: { src: 'assets/media/stl-files/practice-coin.stl', label: 'Download the coin', size: 'STL, 557 KB' } },
        ],
      },
      {
        id: 'trouble',
        title: 'When something looks wrong',
        caption: 'The usual problems, and where to fix them.',
        cols: ['What it means', 'Fix'],
        rows: [
          ['The model is tiny or huge', 'The size trap', 'Type the right size in the slicer, or export again with Scale at 1000'],
          ['"Not manifold" or "open edges"', 'There is a hole, so the slicer cannot tell inside from outside', 'Use the slicer\'s repair button, or Voxel Remesh in Blender'],
          ['Parts vanish after slicing', 'They are thinner than the printer can draw', 'Make them thicker, or print bigger'],
          ['Spaghetti in the air', 'Something was printed with nothing under it', 'Turn on supports, or turn the model'],
          ['It comes loose from the bed', 'Too little touching the bed', 'Add a base, or turn on Brim in the slicer'],
          ['Round parts look blocky', 'Too few triangles', 'Export again with more detail. The slicer cannot add it back'],
        ],
      },
    ],
    takeawaysTitle: 'If you only remember five things',
    takeaways: [
      'STL is shape only. No color, no size unit.',
      'Always check the size in the slicer before you print.',
      'A game model must become one solid piece first.',
      'Look through the layers. It is free, and it saves hours.',
      'Downloaded models have rules. Free to print for yourself does not always mean you may sell the print. The same goes for our own characters if they started from somebody else\'s model.',
    ],
    methodTitle: 'How this was checked',
    method: [
      'The ship was prepared by script in Blender 5.3.1 and sliced in PrusaSlicer with a 0.4 mm nozzle, 0.2 mm layers, 15% infill and tree supports. Another printer or slicer will give other times.',
      'Nothing was printed. The slicer says the ship and the coin will work, but a first real print often needs a change or two.',
      'Printer prices, print quotes and safety advice come from the pages linked above, read on 2026-12-23. Prices change, so look again before you buy.',
    ],
    links: [
      {
        title: 'Learn more',
        items: [
          { label: 'STL history, Library of Congress', href: 'https://loc.gov/preservation/digital/formats/fdd/fdd000504.shtml' },
          { label: 'STL or 3MF', href: 'https://www.snapmaker.com/blog/3mf-vs-stl/' },
          { label: 'How thin can walls be', href: 'https://formlabs.com/blog/minimum-wall-thickness-3d-printing/' },
          { label: 'Slicers compared', href: 'https://makezine.com/article/digital-fabrication/3d-printing-workshop/slices-are-ready-todays-menu-of-piping-hot-3d-print-slicer-software' },
        ],
      },
      {
        title: 'Blender and Claude',
        items: [
          { label: 'Blender', href: 'https://www.blender.org/' },
          { label: '3D Print Toolbox for Blender', href: 'https://extensions.blender.org/add-ons/print3d-toolbox/' },
          { label: 'Get started with 3D Builds', href: 'https://support.claude.com/en/articles/19151300-get-started-with-claude-3d-builds' },
        ],
      },
      {
        title: 'Prices',
        items: [
          { label: 'Print service quotes', href: 'https://3dprintpick.com/3d-printing-service' },
          { label: 'Print services compared', href: 'https://3dprinting.com/3d-printing-service/' },
          { label: 'Bambu Lab holiday prices', href: 'https://gypsyi.com/news/bambu-lab-official-christmas-sale-2026-printers-from-199-through-january-5' },
          { label: 'Printers for small figures', href: 'https://beginner3dprinter.com/3d-printer-for-miniatures/' },
        ],
      },
      {
        title: 'Safety and rules',
        items: [
          { label: '3D printer safety, University of Illinois', href: 'https://www.drs.illinois.edu/Page/SafetyLibrary/3DPrinterSafety' },
          { label: 'Selling prints: the legal side', href: 'https://all3dp.com/1/things-to-3d-print-and-sell-a-legal-guide/' },
        ],
      },
    ],
  },
  {
    id: 'unreal-vs-godot',
    tags: ['read'],
    title: 'Unreal or Godot?',
    kind: 'Game engine comparison',
    tagline: 'Is Unreal worth switching to when an AI writes most of the code? A real test room, the numbers, and what Unreal 6 changes.',
    tile: 'assets/media/unreal-vs-godot/tile.webp',
    updated: '2026-12-23',
    topLinks: [
      {
        title: 'The engines',
        items: [
          { label: 'Godot', href: 'https://godotengine.org/' },
          { label: 'Unreal Engine', href: 'https://www.unrealengine.com/' },
          { label: 'MetaHuman', href: 'https://www.metahuman.com/' },
        ],
      },
      {
        title: 'The big news',
        items: [
          { label: 'Epic on Unreal 6 and Blueprints', href: 'https://www.unrealengine.com/news/an-update-on-blueprints-and-the-path-to-ue6' },
          { label: 'Unreal 5.9 release notes', href: 'https://dev.epicgames.com/documentation/unreal-engine/unreal-engine-5-9-release-notes' },
          { label: 'Godot 4.8 release', href: 'https://godotengine.org/releases/4.8/' },
        ],
      },
    ],
    about: [
      'Short version: stay on Godot. Unreal looks better when you want real life, and an AI can now work inside it. But Godot fits the way the games here get made, and Epic has said Blueprints, the part of Unreal most beginners learn, will not be in Unreal 6.',
    ],
    intro: [
      'This is not a general "which engine is best" page. It is about one way of working: a person directs, Claude writes the code, builds models in Blender with scripts, puts them in the engine, tests them and saves everything to GitHub.',
      'Godot 4.8 was really run for this page. Unreal 5.9 was not. The Unreal side comes from Epic\'s own pages and from people who tested it, linked at the bottom.',
    ],
    sections: [
      {
        id: 'test',
        title: 'The test: one creepy bedroom in Godot',
        text: 'Claude wrote a script that built this room in Blender, then wrote the Godot scene as a text file. No downloaded models, no AI pictures, and neither program\'s window was ever opened. This is a real Godot 4.8 screenshot.',
        pics: [
          { src: 'assets/media/unreal-vs-godot/room.webp', alt: 'A dark bedroom with peeling striped wallpaper, an iron bed, a glowing lamp, a crooked portrait and an open door to a blue hallway' },
        ],
      },
      {
        id: 'oneline',
        title: 'Two changes, one line each',
        text: 'This is the reason Godot suits an AI so well. The whole scene is 76 lines of readable text, so a change is a small edit you can see, check and undo.',
        pics: [
          { who: 'Make the lamp red', src: 'assets/media/unreal-vs-godot/room-red.webp', alt: 'The same bedroom with red light spilling over the wall and ceiling', note: 'light_color = Color(1, 0.62, 0.3, 1) became Color(1, 0.08, 0.04, 1)' },
          { who: 'Someone is in the hallway', src: 'assets/media/unreal-vs-godot/room-visitor.webp', alt: 'The same bedroom, now with a tall thin figure with small bright eyes standing in the doorway', note: 'visible = false became visible = true' },
        ],
      },
      {
        id: 'workflow',
        title: 'The same job in both engines',
        caption: 'Step by step, for a person working with Claude.',
        cols: ['Godot 4.8', 'Unreal 5.9'],
        rows: [
          ['Game code', 'GDScript. Plain text, and short', 'C++ is plain text but much harder to learn. Blueprints are drawn as boxes and wires'],
          ['Scenes and levels', 'Text files. Claude can read and edit them directly', 'Binary files. Claude has to go through the Unreal editor or a Python script'],
          ['Claude\'s way in', 'It just edits files and runs Godot', 'Epic\'s own Claude connection, which Epic labels experimental'],
          ['Working in the background', 'Yes. That is how this page was made', 'Partly. Scripts, tests and video renders can run by command. The Claude connection needs the editor open'],
          ['Models from Blender', '.glb drops straight in. Tested', '.glb and FBX both import. Characters can need one import setting changed'],
          ['Quaternius models and moves', 'Work', 'Work, says the maker'],
          ['Saving to GitHub', 'You can see which lines changed', 'Saves fine, but GitHub cannot show what changed inside a level or a Blueprint. Big files need Git LFS'],
        ],
      },
      {
        id: 'new',
        title: 'What is new in Unreal for AI',
        text: 'Unreal 5.8 added an official way for an AI to work in the editor, and 5.9 (December 10, 2026) went further. It closes part of the gap, and older comparisons miss it.',
        points: [
          'Claude can work inside the Unreal editor. It can place objects, build Blueprints and materials, take screenshots and run tests. It is free and made by Epic.',
          'It works, but it is young. In one outside test on 5.8, Claude blocked out a courtyard in about two minutes. In the same tests, saving a new level failed both times, and an open Save window froze the connection until the editor was closed.',
          'Epic says to be careful using it on a game you plan to release, because it can still change at any time.',
        ],
      },
      {
        id: 'six',
        title: 'The catch: Unreal 6 drops Blueprints',
        text: 'Blueprints are how most beginners make things happen in Unreal without writing code. In November 2026 Epic said Unreal 6 will not include them, not even in early access.',
        points: [
          'Unreal 6 games will be made in Verse, a different programming language, with a new way of building scenes. Early access was planned for the end of 2027.',
          'Unreal 5 is not going away. Epic says it will keep getting fixes and support, and that AI should be able to convert old projects.',
          'For someone starting today, it means learning a system that is already on its way out. That is a bad time to jump in, unless a game really needs it.',
        ],
      },
      {
        id: 'numbers',
        title: 'The numbers',
        caption: 'Checked on 2026-12-23.',
        cols: ['Godot 4.8', 'Unreal 5.9'],
        rows: [
          ['Price', 'Free, forever. No cut of your sales', 'Free to start. 5% of what a game earns after its first $1 million, or 3.5% if it launches on the Epic store at the same time as everywhere else'],
          ['Download', '70 MB', 'One user reported 39 GB, and 70 GB once unpacked (version 5.8.1)'],
          ['PC it wants', 'Runs on modest PCs. Fancy lighting needs a real graphics card', 'Epic recommends 32 GB of memory and a graphics card with 8 GB'],
          ['Size of a small game', 'The bedroom above as a Windows game: 121 MB, or 54 MB zipped', 'An empty project is about 321 MB. Experts can trim it under 80 MB'],
          ['Games in a browser', 'Yes, with simpler graphics', 'New and experimental. Code projects only'],
          ['Horror games made with it', 'Buckshot Roulette', 'Silent Hill 2 remake, Still Wakes the Deep'],
        ],
      },
      {
        id: 'wins',
        title: 'Where Unreal really is better',
        points: [
          'Light. Unreal\'s Lumen makes light bounce around a room by itself, and it runs on an RTX 2000 card or newer. In the bedroom test, the warm bounce around the lamp was faked with a second weak light.',
          'Godot can do bounced light too. Its own guide rates the automatic kinds as average and the pre-baked kind as excellent, but baked light cannot change while you play.',
          'Realistic people. MetaHuman is made inside Unreal and works best there. Epic does let you use them in other engines, so wanting one is not a reason to switch by itself.',
          'Huge detailed worlds. Unreal has tools for showing millions of tiny details without building simpler copies of every model.',
        ],
      },
      {
        id: 'already',
        title: 'What Godot already does here',
        text: 'Both of these were made in Godot with this same way of working. Moving them to Unreal would mean rebuilding them, not converting them.',
        pics: [
          { who: 'Neon Racers', src: 'assets/media/neon-racers/shot-4.webp', alt: 'Neon cars racing down a glowing rainbow road in space' },
          { who: 'Grid Defenders', src: 'assets/media/grid-defenders/shot-2.webp', alt: 'A giant insect boss flying between city buildings' },
        ],
      },
      {
        id: 'which',
        title: 'Which one for which game',
        caption: 'The pick for each kind of game.',
        cols: ['Pick', 'Why'],
        rows: [
          ['Neon, cartoon or low-poly', 'Godot', 'You would pay for Unreal\'s realism in size and speed and never see it'],
          ['Small or browser game', 'Godot', 'Small files, and it runs in a browser today'],
          ['Moody or retro horror', 'Godot', 'Darkness, fog and one good lamp go a long way. See the bedroom'],
          ['Horror that looks like real life', 'Try Unreal first', 'Light and faces are the whole point of that game'],
          ['Learning to make games', 'Godot', 'Less to learn, and you can read everything Claude wrote'],
        ],
      },
    ],
    takeawaysTitle: 'If you still want to try Unreal',
    takeaways: [
      'Do not move a game. Build this same bedroom in Unreal as a test, and nothing else.',
      'Have about 150 GB free before you install it.',
      'Switch for that one game only if the room looks clearly better to you, and Claude can change it without you fixing things by hand.',
      'If it is a tie, stay on Godot. A finished game in the engine you know beats a prettier one that never ships.',
    ],
    methodTitle: 'How this was checked',
    method: [
      'The bedroom was built with Blender 5.3.1 and Godot 4.8 on a cloud computer. Building the room, loading it into Godot and taking two pictures took about 25 seconds.',
      'That computer has no graphics card, so there are no frame rates here. Godot\'s automatic bounced light was too slow to use on it, which is why the lamp glow is faked.',
      'There is no matching Unreal picture, because Unreal was not installed. So this page cannot show you how much better the same room would look there.',
      'Unreal\'s download size and empty project size come from a forum user and a game studio\'s blog. Epic does not list either.',
      'Prices and rules change. Read Epic\'s license yourself before you sell a game made with it.',
    ],
    links: [
      {
        title: 'Claude and Unreal',
        items: [
          { label: 'Epic\'s guide to the connection', href: 'https://dev.epicgames.com/documentation/unreal-engine/unreal-mcp-in-unreal-editor' },
          { label: 'Outside test with Claude', href: 'https://voyager.so/blog/unreal-engine-mcp' },
          { label: 'What an AI can and cannot do in Unreal', href: 'https://voyager.so/resources/apps/unreal-engine' },
        ],
      },
      {
        title: 'Rules and prices',
        items: [
          { label: 'Unreal license', href: 'https://www.unrealengine.com/license' },
          { label: 'What changed in the 5.9 license', href: 'https://www.gamingonlinux.com/2026/12/epic-games-get-more-generous-with-the-new-unreal-engine-5-9-eula/' },
          { label: 'Godot license', href: 'https://godotengine.org/license/' },
          { label: 'MetaHuman license', href: 'https://www.metahuman.com/license' },
        ],
      },
      {
        title: 'PC and file sizes',
        items: [
          { label: 'PC Epic recommends', href: 'https://dev.epicgames.com/documentation/en-us/unreal-engine/hardware-and-software-specifications-for-unreal-engine' },
          { label: 'Unreal install size', href: 'https://forums.unrealengine.com/t/storage-required-to-install-unreal-engine-5-8-1/2740177' },
          { label: 'Unreal game size', href: 'https://www.strayspark.studio/blog/ue5-packaging-shipping-build-size-optimization' },
        ],
      },
      {
        title: 'Light',
        items: [
          { label: 'Bounced light in Godot', href: 'https://docs.godotengine.org/en/stable/tutorials/3d/global_illumination/introduction_to_global_illumination.html' },
          { label: 'Lumen speed guide', href: 'https://dev.epicgames.com/documentation/en-us/unreal-engine/lumen-performance-guide-for-unreal-engine' },
        ],
      },
    ],
  },
  {
    id: 'human-makers',
    tags: ['read'],
    title: 'The 3D toolbox',
    kind: '3D tools, compared',
    tagline: '3D people, moves, creatures, props and textures, sorted by free and paid: what an AI can do with each tool, how much freedom you get, and how well it moves.',
    tile: 'assets/media/human-makers/tile.webp',
    updated: '2026-12-23',
    jump: true,
    priceLinks: [
      {
        price: 'free',
        text: 'Costs nothing, also in a game you sell.',
        groups: [
          {
            title: 'Build in it',
            items: [
              { label: 'Blender', href: 'https://www.blender.org/' },
              { label: 'Blockbench', href: 'https://www.blockbench.net/' },
            ],
          },
          {
            title: 'People',
            items: [
              { label: 'Rocketbox people', href: 'https://github.com/microsoft/Microsoft-Rocketbox', note: '400+ moves included' },
              { label: 'MPFB', href: 'https://extensions.blender.org/add-ons/mpfb/' },
              { label: 'Blender Human Base Meshes', href: 'https://www.blender.org/download/demo-files/' },
              { label: 'VRoid Studio', href: 'https://vroid.com/en/studio', note: 'anime' },
              { label: 'MetaHuman', href: 'https://www.metahuman.com/', note: 'until you earn $1 million a year' },
              { label: 'CharMorph', href: 'https://github.com/Upliner/CharMorph', note: 'some characters need credit' },
              { label: 'Humanizer for Godot', href: 'https://github.com/NitroxNova/humanizer' },
            ],
          },
          {
            title: 'Moves',
            items: [
              { label: 'Mixamo', href: 'https://www.mixamo.com/', note: 'needs a free Adobe account' },
              { label: 'Mesh2Motion', href: 'https://mesh2motion.org/', note: 'dragons, spiders, sharks and people' },
              { label: 'Kimodo', href: 'https://github.com/nv-tlabs/kimodo', note: 'runs on your own PC' },
              { label: 'AccuRIG 2', href: 'https://actorcore.reallusion.com/auto-rig', note: 'adds a skeleton' },
            ],
          },
          {
            title: 'Textures and lighting',
            items: [
              { label: 'Poly Haven', href: 'https://polyhaven.com/', note: 'props too, only its Blender add-on costs money' },
              { label: 'ambientCG', href: 'https://ambientcg.com/', note: '2,000+ materials' },
              { label: 'cgbookcase', href: 'https://www.cgbookcase.com/', note: 'about 580 textures' },
              { label: '3D Textures', href: 'https://3dtextures.me/' },
              { label: 'ShareTextures', href: 'https://www.sharetextures.com/' },
              { label: 'Screaming Brain Studios', href: 'https://screamingbrainstudios.itch.io/', note: 'retro and tiny textures' },
            ],
          },
          {
            title: 'Props and models',
            items: [
              { label: 'Kenney', href: 'https://kenney.nl/', note: 'simple and clean, no credit needed' },
              { label: 'Poly Pizza', href: 'https://poly.pizza/', note: '10,800+ simple models, many need a credit line' },
              { label: 'NASA 3D Resources', href: 'https://science.nasa.gov/3d-resources/', note: 'real spacecraft and landing sites' },
              { label: 'OpenGameArt', href: 'https://opengameart.org/', note: 'rules differ per item' },
            ],
          },
          {
            title: 'AI model makers',
            items: [
              { label: 'TRELLIS.2', href: 'https://github.com/microsoft/TRELLIS.2', note: 'needs a very strong graphics card' },
            ],
          },
          {
            title: 'AI hookups',
            items: [
              { label: 'Claude connector for Blender', href: 'https://claude.com/connectors/blender', note: 'works on any Claude plan' },
              { label: 'MCP for Blender', href: 'https://github.com/ahujasid/blender-mcp', note: 'made by the community' },
            ],
          },
        ],
      },
      {
        price: 'half',
        text: 'A free version with limits. You pay for more.',
        groups: [
          {
            title: 'People',
            items: [
              { label: 'Quaternius characters', href: 'https://quaternius.com/packs/universalbasecharacters.html', note: 'starter pack free, full pack paid' },
            ],
          },
          {
            title: 'Moves',
            items: [
              { label: 'Quaternius moves', href: 'https://quaternius.com/packs/universalanimationlibrary.html', note: 'starter pack free, full pack paid' },
              { label: 'KinemIQ for Godot', href: 'https://godotengine.org/asset-library/asset/5608', note: 'free exports are limited each month' },
              { label: 'Cascadeur', href: 'https://cascadeur.com/', note: 'free to learn, from $8 a month for a game' },
              { label: 'Rokoko Vision', href: 'https://www.rokoko.com/products/vision', note: '30 seconds a month free, then $12 a month' },
              { label: 'DeepMotion', href: 'https://www.deepmotion.com/', note: 'free to try, from $9 a month for a game' },
            ],
          },
          {
            title: 'Props and models',
            items: [
              { label: 'KayKit', href: 'https://kaylousberg.itch.io/', note: 'most packs free, extras paid' },
              { label: 'Sketchfab', href: 'https://sketchfab.com/', note: 'free and paid mixed, rules differ per model' },
            ],
          },
          {
            title: 'AI model makers',
            items: [
              { label: 'Meshy', href: 'https://www.meshy.ai/', note: 'free if you credit them, $20 a month to own it' },
              { label: 'Tripo', href: 'https://www.tripo3d.ai/', note: 'free to try, $20 a month for a game' },
              { label: 'Hunyuan 3D', href: 'https://3d.hunyuan.tencent.com/', note: 'free on your own PC, website uses paid credits' },
            ],
          },
        ],
      },
      {
        price: 'paid',
        text: 'Costs money before you can put it in a game.',
        groups: [
          {
            title: 'People',
            items: [
              { label: 'Human Generator', href: 'https://humgen3d.com/', note: '$128 for games' },
              { label: 'Easy Characters', href: 'https://superhivemarket.com/products/easy-characters', note: '$69.30 on sale' },
              { label: 'Eden', href: 'https://superhivemarket.com/products/eden-ultimate-charcters-studio-plus-wrap', note: '$59' },
              { label: 'Stylized Male Creator', href: 'https://superhivemarket.com/products/customisable-stylized-male-basemesh--rigged-with-90-blendshapes', note: '$199.99 for games' },
              { label: 'Stylized Female Creator', href: 'https://superhivemarket.com/products/stylized-female-basemesh--rigged-character-with-90-blendshapes', note: '$199.99 for games' },
              { label: 'Realistic Male & Female Bundle', href: 'https://superhivemarket.com/products/realistic-male--female-character-creator-bundle--rigged--280-blendshapes--arkit-52--blender-add-on', note: '$239.99 for games' },
              { label: 'Character Creator 5', href: 'https://www.reallusion.com/character-creator/', note: '$299' },
              { label: 'Daz', href: 'https://www.daz3d.com/', note: 'free app, but a paid license per item for games' },
            ],
          },
          {
            title: 'Faces',
            items: [
              { label: 'Faceit', href: 'https://superhivemarket.com/products/faceit', note: 'from $78' },
              { label: 'KeenTools FaceBuilder', href: 'https://keentools.io/products/facebuilder-for-blender', note: '$19.99 a month, 15 days free' },
            ],
          },
          {
            title: 'AI model makers',
            items: [
              { label: 'Rodin', href: 'https://hyper3d.ai/', note: '$30 a month, free plan is mostly previews' },
            ],
          },
        ],
      },
    ],
    prices: {
      free: ['Blender', 'Blender + Human Base Meshes', 'Blender Human Base Meshes', 'MPFB', 'Rocketbox', 'VRoid Studio', 'MetaHuman', 'CharMorph', 'Mixamo', 'Mesh2Motion', 'Kimodo', 'AccuRIG 2', 'TRELLIS.2', 'Poly Haven', 'ambientCG', 'cgbookcase', '3D Textures', 'ShareTextures', 'Screaming Brain Studios', 'Kenney', 'Poly Pizza', 'NASA 3D Resources', 'OpenGameArt'],
      half: ['Quaternius', 'Quaternius base characters', 'Tripo and Meshy', 'Tripo', 'Meshy', 'Hunyuan 3D', 'KinemIQ', 'Cascadeur', 'Rokoko Vision', 'DeepMotion', 'KayKit', 'Sketchfab'],
      paid: ['Human Generator', 'Easy Characters', 'Eden', 'Stylized Male or Female Creator', 'Realistic Male & Female Bundle', 'Character Creator 5', 'Daz', 'Daz Studio', 'Faceit', 'KeenTools FaceBuilder', 'Rodin'],
    },
    about: [
      'Short version: no single tool wins. The strongest free mix is Blender for the hero you care about, Rocketbox for realistic people in the background, and one shared set of moves played on all of them. An AI helper is strongest where a tool can be run by code, and weakest where somebody has to drag sliders and judge a face by eye.',
    ],
    intro: [
      'Every tool wears a price tag: Free, Half free or Paid. The lists and tables put the free ones first. Prices were checked on 2026-12-23, so look again before you buy.',
      'Tested means an AI assistant ran it for this page in Blender 5.3.1 or Godot 4.8, and the pictures and clips come from that. Read means it was only read about, on the maker\'s own page where possible. Nothing paid was bought.',
    ],
    sections: [
      {
        id: 'winners',
        title: 'Who wins at what',
        caption: 'Opinions, based on the tests and reading on this page.',
        cols: ['Pick', 'Why', 'Second choice'],
        rows: [
          ['An AI can do the most with it', 'Blender', 'Every button is also a line of code, so the AI can build, look at a picture of it, fix it and repeat.', 'MPFB, which is run the same way'],
          ['Creative freedom', 'Blender, sculpting from a free base head', 'No sliders to run out of. Aliens, robots and goldfish are all possible.', 'Character Creator 5, for people'],
          ['Best body moves', 'Rocketbox', 'Over 400 free, natural looking clips, and they play on other tools\' characters too.', 'Quaternius moves, for a snappy game feel'],
          ['Best moving face', 'MetaHuman', 'Hundreds of face shapes made for close-ups.', 'Rocketbox for free. Faceit for a hero you sculpted'],
          ['Most realistic', 'MetaHuman', 'Made for film-like close-ups.', 'Human Generator, which stays inside Blender'],
          ['Runs lightest in a game', 'Rocketbox', 'Under 10,000 triangles each, clothes and hair included.', 'Quaternius'],
          ['Anime', 'VRoid Studio', 'Free, and the face shapes are already in the file.', 'Sculpt it in Blender'],
          ['Surfaces and lighting', 'Poly Haven', 'Free, top quality and no credit needed.', 'ambientCG, for whatever Poly Haven does not have'],
          ['Creatures', 'Mesh2Motion for the moves', 'Free dragon, spider, shark, snake and kaiju moves that work in Godot.', 'Sculpt the body in Blender, or generate it with Tripo or Meshy'],
          ['Props', 'Kenney, KayKit or Poly Haven', 'Look for a free one first. Generate only what you cannot find.', 'Tripo or Meshy'],
        ],
      },
      {
        id: 'scores',
        title: 'The scorecard',
        text: 'Five dots is best. Each score is for the tool as it comes, before you add anything. These are opinions to help you choose, not measurements. The ones marked Read could move a dot or two once somebody really uses them.',
        caption: 'Speed in a game means how light the finished person is.',
        scores: {
          cols: ['AI control', 'Creative freedom', 'Face movement', 'Body moves', 'Realism', 'Speed in a game'],
          rows: [
            ['Blender + Human Base Meshes', 'Tested', 5, 5, 1, 1, 3, 3],
            ['MPFB', 'Tested', 5, 3, 3, 3, 2, 3],
            ['Rocketbox', 'Tested', 4, 2, 4, 5, 4, 5],
            ['VRoid Studio', 'Tested', 1, 3, 4, 2, 1, 3],
            ['MetaHuman', 'Read', 3, 3, 5, 4, 5, 1],
            ['CharMorph', 'Read', 3, 3, 3, 2, 3, 3],
            ['Quaternius', 'Tested', 4, 3, 1, 4, 1, 5],
            ['Tripo and Meshy', 'Read', 5, 3, 1, 3, 3, 2],
            ['Human Generator', 'Read', 4, 3, 4, 2, 5, 3],
            ['Character Creator 5', 'Read', 2, 4, 5, 4, 4, 3],
            ['Easy Characters', 'Read', 3, 3, 2, 3, 4, 2],
            ['Realistic Male & Female Bundle', 'Read', 3, 3, 4, 1, 4, 3],
            ['Daz', 'Read', 2, 3, 4, 3, 5, 1],
          ],
        },
        points: [
          'Nobody gets five everywhere. The most realistic ones are the heaviest and the hardest for an AI to run. The lightest ones give you the least to change.',
          'Blender scores 1 on faces and moves only because it hands you a still, grey head. Everything after that is up to you, which is also why it gets 5 on freedom.',
        ],
      },
      {
        id: 'rocketbox',
        title: 'The big new find: Rocketbox',
        text: 'Microsoft gives away 115 finished people with clothes, jobs, skeletons and moving faces, plus over 400 moves. The clip shows four of them in Godot 4.8 having a drink, talking, sitting and knocking on a door. Perfect for a place where characters hang out, or a realistic horror game.',
        pics: [
          { src: 'assets/media/human-makers/rocketbox-life.webp', video: 'assets/media/human-makers/rocketbox-life.mp4', alt: 'Four realistic people in Godot: a woman drinking, a nurse talking with her hands, a man sitting on a box, and a guard knocking on a door', note: 'The sitting clip, the door and the seat were lined up by hand. She has no cup because the moves come without props.' },
        ],
        points: [
          'The people: office staff, police, medics, builders, chefs, soldiers, sports players, casual adults and a few children.',
          'The license is MIT. You can sell a game with them. Keep the license text with your game.',
          'The catch: these are fixed people. You can recolor clothes and swap textures, but there are no sliders for a new face. The art is also years old, so it holds up in a game view, not in a film close-up.',
          'Two people in one scene can be the same model. Players notice twins, so change the clothes color at least.',
        ],
      },
      {
        id: 'rocketbox-faces',
        title: 'Rocketbox faces up close',
        text: 'Every one of the four tried here has 175 face shapes, including the full set phones use for face tracking and a set of mouth shapes for speech. Blinking and talking work well. Moods are subtle.',
        small: true,
        pics: [
          { who: 'Resting', src: 'assets/media/human-makers/face-rocketbox-rest.webp', alt: 'A realistic young man with short dark hair and a blue shirt, looking to the side' },
          { who: 'Blink', src: 'assets/media/human-makers/face-rocketbox-blink.webp', alt: 'The same man with his eyes closed' },
          { who: 'Saying "ah"', src: 'assets/media/human-makers/face-rocketbox-talk.webp', alt: 'The same man with his mouth open' },
          { who: 'Angry', src: 'assets/media/human-makers/face-rocketbox-angry.webp', alt: 'The same man with lowered brows and a slight frown' },
        ],
      },
      {
        id: 'heads',
        title: 'Three free starting heads, all in grey',
        text: 'Same light, same camera, no paint and no hair. Grey is the honest way to compare, because nothing can hide behind the skin.',
        pics: [
          { who: 'Blender\'s pack', src: 'assets/media/human-makers/head-blenderpack.webp', alt: 'A smooth grey stylized head with big eyes and big ears', note: 'The smoothest shape, but this stylized head reads as a cartoon kid. The pack has realistic heads too. No hair, clothes or skeleton.' },
          { who: 'Quaternius', src: 'assets/media/human-makers/head-quaternius.webp', alt: 'A grey head with sharp brows, amber eyes and simple flat shapes', note: 'The most attitude out of the box, with hair and a skeleton ready. The least detail: you can see the flat edges.' },
          { who: 'MPFB', src: 'assets/media/human-makers/head-mpfb.webp', alt: 'A plain natural grey adult head', note: 'A proper adult face that can blink and smile. It is also plain. Expect to sculpt on top if it is your hero.' },
        ],
      },
      {
        id: 'hands',
        title: 'And their hands',
        text: 'Hands give a cheap character away faster than the face does.',
        pics: [
          { who: 'Blender\'s pack', src: 'assets/media/human-makers/hand-blenderpack.webp', alt: 'A smooth rounded grey hand', note: 'Best of the three. Soft and round, with no hard edges.' },
          { who: 'Quaternius', src: 'assets/media/human-makers/hand-quaternius.webp', alt: 'A grey hand with long fingers and square tips', note: 'Square fingertips. Fine from a distance, rough up close.' },
          { who: 'MPFB', src: 'assets/media/human-makers/hand-mpfb.webp', alt: 'A natural grey hand with faint fingernails', note: 'Natural, with fingernails already there.' },
        ],
      },
      {
        id: 'ai',
        title: 'Where an AI helper shines',
        text: 'This picture is the best argument for tools an AI can run by code. One short script made 12 different people in MPFB, picking age, body, height, skin, hair and clothes by itself. It took 28 seconds, not counting the picture.',
        pics: [
          { src: 'assets/media/human-makers/mpfb-crowd.webp', alt: 'Twelve different MPFB people standing in two rows in a grey studio', note: 'Made in one go with nothing fixed by hand. The free starter clothes run out fast, so the outfits repeat. The first try had overalls with torn black patches, so that outfit was left out.' },
        ],
        points: [
          'Best at: anything repeated. Making a crowd, renaming bones, moving one dance onto ten people, exporting, checking every character in every move.',
          'Good at: building from a clear drawing, if it can take a picture of its own work and fix what looks wrong. Give it front, side and three-quarter drawings.',
          'Weak at: taste and likeness. It can say an eye is closed. It is much worse at saying a face has charm. That call stays with you.',
          'Stuck at: apps that only have sliders and buttons. An AI can click through those, but it is slow and breaks easily.',
          'Claude has an official connector for Blender. It lets the AI work in the Blender window while you watch. For this page Blender ran with no window, from scripts, which is better for big batches.',
        ],
      },
      {
        id: 'tools',
        title: 'Tool by tool: AI, freedom and moves',
        text: 'What to hand to the AI, how far you can push the look, and how well the result moves.',
        cards: [
          {
            who: 'Blender + Human Base Meshes', how: 'Tested',
            facts: [
              ['How an AI shines', 'Total control through code. It can sculpt in small steps, paint, build the skeleton, add face shapes and export. Ask for a picture after each step.'],
              ['Creative freedom', 'Unlimited. This is the only pick for a character nobody has seen before.'],
              ['Moves', 'None included. Add a skeleton with Quaternius bone names and hundreds of moves fit.'],
              ['Weak spot', 'The slowest route. A good hero takes many rounds.'],
            ],
          },
          {
            who: 'MPFB', how: 'Tested',
            facts: [
              ['How an AI shines', 'Writes a person as a list of settings, so it can make one or a hundred. The best tool here for quick, different extras.'],
              ['Creative freedom', 'Wide for normal humans. Weak for style: they all share the same plain look.'],
              ['Moves', 'Takes moves from other tools well once they are matched to its bones. The face can blink, smile and talk.'],
              ['Weak spot', 'Hair like a helmet and dated clothes. Safe, not impressive.'],
            ],
          },
          {
            who: 'Rocketbox', how: 'Tested',
            facts: [
              ['How an AI shines', 'Picks people for a scene, converts them for Godot, recolors clothes and matches moves in bulk.'],
              ['Creative freedom', 'Low. You choose from 115 people, you do not design one.'],
              ['Moves', 'The best free set here: drinking, sitting, talking, dancing, being drunk, holding an umbrella.'],
              ['Weak spot', 'Older art. Last updated in 2022.'],
            ],
          },
          {
            who: 'VRoid Studio', how: 'Sample person tested',
            facts: [
              ['How an AI shines', 'Hardly at all while you design. It helps afterwards, with the Godot side and the face shapes.'],
              ['Creative freedom', 'High inside anime: hair is drawn stroke by stroke, and clothes can be painted. Zero outside anime.'],
              ['Moves', 'Lively face shapes built in. Body moves come from elsewhere, and they fit.'],
              ['Weak spot', 'You do the designing by hand.'],
            ],
          },
          {
            who: 'MetaHuman', how: 'Free under $1 million a year. Read',
            facts: [
              ['How an AI shines', 'It can be run by Python code, but only inside Unreal on a signed-in PC. Unreal is a big install to look after.'],
              ['Creative freedom', 'Lots of control, always inside believable humans.'],
              ['Moves', 'The best face on this list. Bodies use Unreal\'s moves and tools.'],
              ['Weak spot', 'Very heavy, and made for Unreal. A community project shows them in Godot after extra work. Read the license, and note that they cannot be used to train AI.'],
            ],
          },
          {
            who: 'Quaternius', how: 'Starter packs free, full packs paid. Tested',
            facts: [
              ['How an AI shines', 'Clean files and one shared skeleton, so mixing bodies, outfits and moves by script is easy.'],
              ['Creative freedom', 'Medium. Great as a base to sculpt over, and it already has style.'],
              ['Moves', 'Snappy game moves: run, jump, punch, roll, sword. They fit the characters with no matching at all.'],
              ['Weak spot', 'Little detail and no moving face until you add one.'],
            ],
          },
          {
            who: 'Human Generator', how: '$68, or $128 for games. Read',
            facts: [
              ['How an AI shines', 'Its docs describe Python control for most of what it does. That makes it the easiest realistic maker for an AI, on paper.'],
              ['Creative freedom', 'Good for realistic people. Same limits as any slider tool.'],
              ['Moves', 'A 52 shape face rig that can take iPhone face recordings. Poses included, moves come from elsewhere.'],
              ['Weak spot', 'Its best feature is real strand hair, and that becomes flat cards in a game.'],
            ],
          },
          {
            who: 'Character Creator 5', how: '$299. Read',
            facts: [
              ['How an AI shines', 'Has AI inside: a picture becomes a model, then gets wrapped onto a body that can move. An outside helper has less to grab.'],
              ['Creative freedom', 'The widest of the people makers, from realistic to cartoon.'],
              ['Moves', 'Strong faces and bodies, with a big paid library behind it.'],
              ['Weak spot', 'Price, extra licenses for some items, Windows only, no official Godot support. The trial cannot export FBX.'],
            ],
          },
          {
            who: 'Easy Characters', how: '$69.30 on sale. Read',
            facts: [
              ['How an AI shines', 'Unproven. It lives in Blender, so code can probably reach it, but the store page does not mention scripts.'],
              ['Creative freedom', '127 clothing pieces and 122 face controls. Looks great in pictures.'],
              ['Moves', '20 ready moves and 115 poses. The full face rig is promised, not out.'],
              ['Weak spot', 'Built for pretty Blender pictures: real strand hair, no triangle count given, and no mention of Godot.'],
            ],
          },
          {
            who: 'Realistic Male & Female Bundle', how: '$119.99, or $239.99 commercial. Read',
            facts: [
              ['How an AI shines', 'Saves people as small text files and makes background people in batches. Both suit an AI well.'],
              ['Creative freedom', 'Over 280 shape sliders, but only 4 outfits.'],
              ['Moves', 'Full 52 shape face. Body moves come from elsewhere.'],
              ['Weak spot', 'Its page lists Blender up to 5.1.'],
            ],
          },
          {
            who: 'Daz', how: 'Free app, Premier $18.98 a month. Read',
            facts: [
              ['How an AI shines', 'Little. It is a store and an app you click through.'],
              ['Creative freedom', 'A giant shop of realistic people and clothes, if you keep paying.'],
              ['Moves', 'Good inside Daz. Bringing them to Godot was not checked.'],
              ['Weak spot', 'Every item in a game needs its own Interactive License. Skip it for games.'],
            ],
          },
          {
            who: 'Claude\'s 3D Builds', how: 'Part of Claude. Read',
            facts: [
              ['How an AI shines', 'You describe an object and the AI builds it, with real measurements.'],
              ['Creative freedom', 'High for objects: gadgets, parts, things to 3D print.'],
              ['Moves', 'Not made for that. No skeleton and no face.'],
              ['Weak spot', 'Wrong tool for game characters. Right tool for a printed trophy of one.'],
            ],
          },
        ],
      },
      {
        id: 'freedom',
        title: 'Creative freedom, from most to least',
        steps: true,
        points: [
          'Sculpting in Blender. Anything you can draw.',
          'AI model makers. Anything you can describe, but you do not control the details, and two tries never match.',
          'Character Creator 5 and VRoid Studio. Big range, inside their own style.',
          'MetaHuman, Human Generator, the Realistic Bundle, Easy Characters and MPFB. Any human you like, but always a normal human.',
          'Quaternius. A few strong bodies to dress up or sculpt over.',
          'Rocketbox. Pick a finished person off the shelf.',
        ],
      },
      {
        id: 'dance',
        title: 'Better animation: the move matters more than the maker',
        text: 'One dance, played on three people from three different tools in Godot 4.8. All 52 matched bones lined up on each one. So you do not have to pick a people maker for its moves. Pick the look, then borrow the moves.',
        pics: [
          { src: 'assets/media/human-makers/same-dance.webp', video: 'assets/media/human-makers/same-dance.mp4', alt: 'A realistic man, a plain game style man and an anime woman doing the same dance side by side', note: 'Left to right: Rocketbox, MPFB, VRoid. The dance is from Rocketbox. The MPFB skin was darkened a little so all three suit the same light.' },
        ],
      },
      {
        id: 'mocap',
        title: 'Natural moves or game moves',
        text: 'The same man four times. First and third: natural, everyday moves from Rocketbox. Second and fourth: punchy game moves from Quaternius.',
        pics: [
          { src: 'assets/media/human-makers/natural-vs-game.webp', video: 'assets/media/human-makers/natural-vs-game.mp4', alt: 'The same man four times: two walks on the left, two dances on the right', note: 'Left to right: Rocketbox walk, Quaternius walk, Rocketbox dance, Quaternius dance.' },
        ],
        points: [
          'The natural ones have small shifts of weight, like a real person. Use them for realistic games, horror, and people hanging out. They look recorded from real people, but Microsoft does not say how they were made.',
          'The game ones are bigger and easier to read from far away. Use them for action, platformers and stylized heroes.',
          'Do not mix them on one character. The switch from one kind to the other looks odd.',
          'The most common ugly thing is clothes and hands poking through the body. No tool on this page fixes that for you. Check every outfit in every move.',
        ],
      },
      {
        id: 'motion-tools',
        title: 'Where to get moves',
        caption: 'Checked on 2026-12-23. Rocketbox, Quaternius and Mesh2Motion were tested, the rest were read about.',
        cols: ['Price', 'What you get', 'Good for', 'Watch out'],
        rows: [
          ['Rocketbox', 'Free, MIT', 'Over 400 natural moves', 'Everyday life', 'Bones must be matched to your character first'],
          ['Mixamo', 'Free with an Adobe account', 'A huge set of moves, plus automatic skeletons', 'Filling gaps fast', 'Humans only. You may not share the raw files, so keep them out of a public repo'],
          ['Mesh2Motion', 'Free, open source', 'Puts a skeleton and moves into your model, in the browser. Humans, birds, dragons, spiders, kaiju, foxes, horses, fish and snakes', 'Creatures', 'Your creature needs roughly the same body shape as one of theirs'],
          ['Kimodo', 'Free, from NVIDIA', 'Type a sentence, get a move', 'An AI helper making new moves by script', 'Wants a 17 GB NVIDIA card, but has a slower setting that needs under 3 GB. Check the license of the model you pick'],
          ['AccuRIG 2', 'Free, Windows', 'Puts a skeleton with fingers into your model', 'Your own sculpt or an AI model', 'Skeleton only, no face'],
          ['Quaternius', 'Free, CC0. Paid versions have more', 'Game moves on one shared skeleton', 'Action and stylized games', 'The free pack is the smaller one'],
          ['KinemIQ', 'Free account with monthly limits, then from about $17 a month', '460 recorded moves through a Godot plugin', 'Godot games', 'Some clips ask you to credit the maker'],
          ['Cascadeur', 'Free to learn, from $8 a month paid yearly for games', 'You pose, its AI fills in believable movement and weight', 'Your own fights, falls and signature moves', 'The free one is non-commercial and has no FBX export'],
          ['Rokoko Vision', '30 seconds of video a month free. Then $12 a month, or $10 paid yearly', 'Turns a video of you into moves', 'Acting out a scene yourself', 'One camera guesses at depth. Expect cleanup'],
          ['DeepMotion', 'From $9 a month paid yearly', 'Video into moves', 'The same job, more options', 'The free plan is non-commercial'],
        ],
      },
      {
        id: 'creatures',
        title: 'Free creatures that already move: Mesh2Motion',
        text: 'Five models and their moves from Mesh2Motion, running in Godot 4.8. Every bone matched. Models and moves are public domain, so you can sell a game with them and no credit is needed.',
        pics: [
          { src: 'assets/media/human-makers/creatures.webp', video: 'assets/media/human-makers/creatures.mp4', alt: 'A roaring black dragon, a blue legged spider, a teal kaiju, a striped snake and a grinning shark, all moving', note: 'Their own simple models, straight from the project. Only the placing and the light were done here.' },
        ],
        points: [
          'The real trick: upload your own monster, and the site puts a matching skeleton inside and plays these moves on it. That part was not tried here.',
          'They are light, from 1,210 triangles for the snake to 6,656 for the shark, so a swarm is no problem.',
          'The dragon has 11 moves: attack, breathe fire, roar, flap, glide, land, take off, walk, idle, get hurt and die.',
          'The files on their GitHub are squeezed in a way Blender could not open here. The website gives you normal .glb or .fbx files.',
        ],
      },
      {
        id: 'realistic',
        title: 'The realistic ones, head to head',
        caption: 'Rocketbox was tested. The others were read about on 2026-12-23.',
        cols: ['MetaHuman', 'Human Generator', 'Character Creator 5', 'Rocketbox'],
        rows: [
          ['AI editing control', 'Python inside Unreal only', 'Python inside Blender', 'Its own AI features, little for an outside helper', 'Plain files, so any script works'],
          ['Speed in a game', 'Heavy. Needs its lighter versions', 'Medium. Makes lighter versions and flat hair for you', 'Medium. Has tools to make it lighter', 'Very light'],
          ['Creative freedom', 'Any believable human', 'Any believable human', 'Realistic to cartoon', 'Pick from 115'],
          ['Animation', 'Best face there is', '52 face shapes, moves from elsewhere', 'Strong face and body', '175 face shapes and over 400 moves'],
          ['Getting it into Godot', 'Community project, extra work', 'Has a Godot export setting', 'By hand through FBX', 'Tested, works'],
          ['Cost for a game you sell', 'Free under $1 million a year', '$128 once', '$299 plus licenses for some items', 'Free'],
          ['Best for', 'A few faces in close-up', 'A realistic cast made in Blender', 'A studio style workflow', 'Everyone in the background'],
        ],
        points: [
          'MetaHuman or Human Generator for a Godot game? Human Generator. It stays in Blender, an AI can run it by code, and its export knows about Godot. MetaHuman wins only if the face fills the screen, or if you build in Unreal.',
          'Try Rocketbox before paying for either. It may already be enough.',
        ],
      },
      {
        id: 'weight',
        title: 'How heavy is each person',
        text: 'Less is faster. A crowd of 20 Rocketbox people is about 170,000 triangles. The same crowd in dressed MPFB people is about 659,000.',
        caption: 'The first four were counted from the real files. MetaHuman is from its published numbers.',
        cols: ['Triangles', 'Bones', 'Face shapes'],
        rows: [
          ['Rocketbox people, dressed (four counted)', '7,364 to 9,515', '80', '175'],
          ['Quaternius mannequin, no clothes', '13,743', '53', 'None'],
          ['VRoid sample people, dressed', '25,000 to 28,000', '101 to 125', 'About 40 on the one tested'],
          ['MPFB man, dressed', '32,966', '53', 'As many as you add'],
          ['MetaHuman, best quality', '24,000 points in the head alone', '713 in the face rig', '669'],
        ],
      },
      {
        id: 'libraries',
        title: 'Free libraries: surfaces, props and models',
        text: 'Look here before you build it, buy it or generate it.',
        caption: 'Checked on 2026-12-23. Poly Haven, KayKit and Kenney files were tested. The rest were read about.',
        cols: ['What is in it', 'Credit needed', 'Best for', 'Watch out'],
        rows: [
          ['Poly Haven', 'About 2,500 skies, textures and models', 'No', 'The best quality. Start here', 'No people and no space skies'],
          ['ambientCG', 'Over 2,000 materials, plus skies, decals and some models', 'No', 'Filling the gaps: metal, ice, rock, ground, fabric, tiles', 'So much that it is easy to grab too many'],
          ['cgbookcase', 'About 580 textures, most up to 4K', 'No', 'Extra walls, floors and rocks', 'Much smaller than the two above'],
          ['3D Textures', 'Textures with all their maps', 'No', 'Stylized and sci-fi looks', 'The biggest sizes are for Patreon supporters'],
          ['ShareTextures', 'Over 1,000 textures', 'No', 'Wood, stone and floors', 'You may not pass the files on, so keep them out of a public GitHub repo'],
          ['Screaming Brain Studios', 'Packs of small, retro textures', 'No', 'Nintendo 64 and PlayStation 1 looks', 'Too chunky for a realistic game'],
          ['Kenney', 'Over 200 packs, 3D and 2D', 'No', 'Clean toy-like towns, cars, space and menus', 'Many small games use it, so people may recognize it'],
          ['Poly Pizza', 'Over 10,800 simple models from many makers', 'Often. Each page says so', 'One odd prop you need right now', 'Styles vary a lot. Keep a list of who to credit'],
          ['NASA 3D Resources', 'Real spacecraft, asteroids and landing sites', 'Read their media rules', 'Space games', 'Some are heavy. Do not use the NASA logo or hint that NASA backs your game'],
          ['OpenGameArt', 'Thousands of 2D, 3D and sound files', 'Depends on the item', 'Small finds', 'Some licenses force you to share your own work. Pick CC0 ones'],
          ['KayKit', 'About 25 packs with matching characters', 'No, for the free packs', 'Dungeons, towns and cute heroes', 'One strong style. It clashes with realistic things'],
          ['Sketchfab', 'Millions of models, free and paid', 'Depends on the model', 'Finding one exact thing', 'Skip anything marked NC. That means not in a game you sell'],
        ],
        points: [
          'Take a small set and use it everywhere. Twenty materials you know well look better than five hundred that do not match.',
          'An AI helper shines here: Poly Haven, ambientCG and Poly Pizza can be reached by code, so it can find, download, shrink and set up a material for Godot. You pick the look.',
          'Write down where each file came from and its license on the day you download it.',
        ],
      },
      {
        id: 'materials',
        title: 'What a material does to a plain ball',
        text: 'Same ball, same light, four Poly Haven materials. A material is more than a picture: extra maps tell the light where it is bumpy, shiny or dull. ambientCG and cgbookcase work the same way.',
        small: true,
        pics: [
          { who: 'Brick', src: 'assets/media/human-makers/material-brick.webp', alt: 'A ball covered in rough red brick' },
          { who: 'Wood floor', src: 'assets/media/human-makers/material-wood.webp', alt: 'A shiny ball with a zigzag wood floor pattern' },
          { who: 'Leather', src: 'assets/media/human-makers/material-leather.webp', alt: 'A ball covered in soft brown leather' },
          { who: 'Marble tiles', src: 'assets/media/human-makers/material-marble.webp', alt: 'A ball covered in small grey marble tiles' },
        ],
      },
      {
        id: 'props',
        title: 'Free props, two styles',
        text: 'Both scenes are Godot 4.8 screenshots, put together by a script from finished pieces.',
        pics: [
          { who: 'KayKit', src: 'assets/media/human-makers/props-kaykit.webp', alt: 'A toy-like dungeon room with a wooden door, a treasure chest, gold coins, barrels and a laid table', note: 'From the free Dungeon Remastered pack. The whole room is 12,954 triangles.' },
          { who: 'Kenney', src: 'assets/media/human-makers/props-kenney.webp', alt: 'A small bright town with colored houses, trees, a road and a fountain', note: 'From his free city starter kit. The whole block is 4,736 triangles.' },
        ],
      },
      {
        id: 'polyhaven',
        title: 'Poly Haven: free lighting, surfaces and props',
        text: 'The same MPFB man and the same camera four times. Only the Poly Haven sky changed. One HDRI (a photo of a whole place, all the way around) does the background, the light and the reflections at once.',
        small: true,
        pics: [
          { who: 'Forest', src: 'assets/media/human-makers/light-forest.webp', alt: 'A man in a blue shirt in soft green forest light' },
          { who: 'Sunset', src: 'assets/media/human-makers/light-sunset.webp', alt: 'The same man in cool dusk light with a pink sky' },
          { who: 'Warehouse', src: 'assets/media/human-makers/light-warehouse.webp', alt: 'The same man in flat grey indoor light' },
          { who: 'Photo studio', src: 'assets/media/human-makers/light-studio.webp', alt: 'The same man against black with one strong light from the side' },
        ],
        points: [
          'About 2,500 HDRIs, textures and 3D models. Everything is CC0: use it in games you sell, change it, no credit needed, and it can sit in a public GitHub repo.',
          'Great for ground, walls, metal, rocks and lighting. It has no people, and no space skies.',
          'For a retro look, shrink the textures to 64 to 256 pixels.',
          'Everything on the website is free by hand. The full Blender add-on costs $49 once or $5 a month. There is also a free Poly Haven Lite library on the Blender extensions site. Its limits were not checked.',
        ],
      },
      {
        id: 'ai-models',
        title: 'AI model makers: a picture or a sentence into 3D',
        text: 'Great for props, creatures and side characters. Not for a hero: the hidden sides are guesses, and none of them gives you a face that can talk.',
        caption: 'Read on 2026-12-23. None of these were tested here.',
        cols: ['Price', 'Shines at', 'Skeleton', 'Watch out'],
        rows: [
          ['TRELLIS.2', 'Free, MIT', 'Best license of the lot', 'No', 'Needs an NVIDIA card with 24 GB of memory'],
          ['Tripo', '$20 a month for 3,000 credits. Free: 200 a month', 'Light models: a low-poly mode from 500 to 20,000 triangles', 'Yes, 8 body types including animals', 'Free models are public and non-commercial'],
          ['Meshy', '$20 a month, about 1,000 credits. Free: 100 a month', 'The easiest start. Has a Godot plugin and over 600 moves', 'Yes, body only', 'A textured model costs 30 to 35 credits. Free models need a credit to Meshy'],
          ['Hunyuan 3D', 'Paid website, or free open versions', 'Running it on your own PC', 'On the paid site', 'The open license leaves out the EU, the UK and South Korea. Results need cleaning in Blender. Only trust the official site'],
          ['Rodin', '$30 a month, or $24 paid yearly. The free plan is mostly previews', 'Fine detail on one special object', 'None found', 'Detailed also means heavy'],
        ],
        points: [
          'How an AI helper shines here: Tripo and Meshy can both be run by code. The helper can order ten barrels, shrink them, fix the size and drop them in Godot. You choose the ones that look right.',
          'Use one tool and one style sentence for a whole set, or your props will not look like they belong together.',
        ],
      },
      {
        id: 'stuck',
        title: 'Stuck on a face? Do it in this order',
        steps: true,
        points: [
          'Draw or generate the same face from the front, the side and a three-quarter angle. One front picture is not enough: the nose, jaw and eye depth end up as guesses.',
          'Start from a head that already works. Blender\'s Human Base Meshes are free, public domain, and come in realistic and stylized versions made for sculpting. That beats starting from a ball.',
          'Get the shape right in plain grey before any paint. If it does not look like the character in grey, texture will not save it.',
          'Make the face move with shape keys: blink, smile, mouth open, angry and brows up cover most game scenes. Export as .glb and Godot shows them as sliders called blend shapes.',
          'Want full lip sync instead of five shapes? Faceit is the paid shortcut. It builds the 52 face shapes phones use for face tracking, and its page says it works on cartoon faces too.',
        ],
      },
      {
        id: 'moves',
        title: 'A free face that moves in Godot',
        text: 'Real Godot 4.8 screenshots of one MPFB man. Only the blend shapes change between pictures. The shapes come with MPFB, and a small script turned them into shape keys before the export.',
        small: true,
        pics: [
          { who: 'Resting', src: 'assets/media/human-makers/face-mpfb-neutral.webp', alt: 'A young MPFB man with a resting face, turned slightly to the side' },
          { who: 'Blink', src: 'assets/media/human-makers/face-mpfb-blink.webp', alt: 'The same man with both eyes closed' },
          { who: 'Smile', src: 'assets/media/human-makers/face-mpfb-smile.webp', alt: 'The same man smiling with his mouth closed' },
          { who: 'Mouth open', src: 'assets/media/human-makers/face-mpfb-open.webp', alt: 'The same man with his mouth wide open, teeth showing' },
        ],
      },
      {
        id: 'vroid',
        title: 'If anime is fine: VRoid Studio',
        text: 'A free character maker with sliders and paintable hair. These are Godot 4.8 screenshots of one of its public domain sample people. The face shapes were already inside the file, with nothing to set up.',
        small: true,
        pics: [
          { who: 'Resting', src: 'assets/media/human-makers/face-vroid-neutral.webp', alt: 'An anime woman with a short crimson bob and dark blue eyes' },
          { who: 'Blink', src: 'assets/media/human-makers/face-vroid-blink.webp', alt: 'The same woman with her eyes closed' },
          { who: 'Laugh', src: 'assets/media/human-makers/face-vroid-laugh.webp', alt: 'The same woman laughing with her eyes shut' },
          { who: 'Angry', src: 'assets/media/human-makers/face-vroid-angry.webp', alt: 'The same woman frowning with lowered brows' },
        ],
      },
      {
        id: 'makers',
        title: 'Every people maker: price and rules',
        caption: 'Checked on 2026-12-23. Prices and rules change, so read their pages before you buy.',
        cols: ['Price', 'Look', 'Face movement', 'In a game you sell', 'Works with'],
        rows: [
          ['Blender Human Base Meshes', 'Free', 'Realistic and stylized heads and bodies, no hair or clothes', 'You add the shapes', 'Yes, public domain', 'Blender 4.2 or newer'],
          ['MPFB', 'Free', 'Natural, a bit plain', 'Yes. Tested in Godot', 'Yes', 'Blender 4.2 or newer. Tested in 5.3.1'],
          ['Rocketbox', 'Free', 'Realistic, a bit dated', 'Yes, 175 shapes. Tested in Godot', 'Yes, MIT license. Keep the license text with it', 'FBX files. Tested in Blender 5.3.1'],
          ['VRoid Studio', 'Free', 'Anime', 'Yes, built in. Tested in Godot', 'Yes for people you make. Some sample people have their own rules', 'Its own app. A free add-on opens the files in Blender'],
          ['CharMorph', 'Free', 'Natural', 'Yes, through a Blender face rig', 'Depends on the character. Vitruvian is public domain, Antonia and Reom need credit', 'Blender 3.3 or newer. Last code update 2024, so 5.3 is a maybe'],
          ['MetaHuman', 'Free under $1 million a year', 'Very realistic', 'Yes, very detailed', 'Yes. Other engines are allowed, but its license pages do not all say the same, so read them first', 'Made in Unreal. Getting it into Blender takes an unofficial add-on'],
          ['Quaternius base characters', 'Free basics, paid extras', 'Clean, stylized, low detail', 'You add the shapes', 'Yes, CC0 for these. Some of its newer packs have a different license', 'Any engine. Made for Godot, Unity and Unreal'],
          ['Daz Studio', 'Free app, paid content. Premier is $18.98 a month', 'Realistic', 'Yes in Daz. Moving it to Godot not checked', 'Only items you buy an extra Interactive License for', 'Its own app'],
          ['Human Generator', '$68, or $128 for games', 'Realistic', 'Yes, 52 shapes and iPhone recording. Not tested', 'Only with the $128 license', 'Store lists Blender 3.6 to 5.2'],
          ['Realistic Male & Female Bundle', '$119.99, or $239.99 commercial', 'Realistic', 'Yes, 52 shapes', 'Get the $239.99 license', 'Blender 3.6 to 5.1. Its page lists Godot'],
          ['Eden', '$59', 'Stylized', 'Its page does not say', 'Its page does not say. Ask first', 'Blender 5.0 to 5.3'],
          ['Easy Characters', '$69.30 on sale, normally $99', 'Clean and realistic', '18 expressions. Full face rig promised, not out yet', 'Store page says what you make is yours', 'Blender 5.2 or newer'],
          ['Stylized Male or Female Creator', '$99.99 each, or $199.99 commercial', 'Stylized', 'Yes, over 90 face shapes', 'Get the $199.99 license', 'Tested by the maker in Blender 5.2'],
          ['Character Creator 5', '$299', 'Realistic to stylized', 'Yes', 'Read the export license first', 'Its own Windows app, free Blender plugin'],
          ['KeenTools FaceBuilder', '$19.99 a month, 15 day free trial', 'A real person, from photos', 'Yes, 51 face shapes', 'Yes', 'Blender add-on, heads only'],
          ['Faceit', 'From $78', 'Uses your own model', 'This is its whole job', 'Your model stays yours', 'Blender 3.0 to 5.3'],
        ],
      },
      {
        id: 'apps',
        title: 'Blender and Blockbench: the ones you build in',
        points: [
          'Blender is free and does all of it: sculpting, painting, skeletons, face shapes and the .glb export Godot likes. What you make is yours. Most things on this page end up in here.',
          'Blockbench is free too, and much simpler. It is made for blocky, low-poly models with pixel textures, so it suits Nintendo 64 style props. It is not for smooth faces.',
        ],
      },
      {
        id: 'face',
        title: 'Human Generator or MPFB: the face',
        text: 'Look at the hair first. Human Generator grows real strands. The hair MPFB comes with is a molded shape with a picture of hair on it, so it looks like a helmet up close. Skin is closer than you might expect.',
        pics: [
          { who: 'Human Generator', src: 'assets/media/human-makers/humgen-face.webp', alt: 'A realistic young man with a thick black fringe, small smile and detailed skin, shown inside Blender', note: 'Their own demo picture, cropped from a screenshot of the Human Generator home page. The orange line and the video button are part of it.', link: { label: 'See it on humgen3d.com', href: 'https://humgen3d.com/' } },
          { who: 'MPFB', src: 'assets/media/human-makers/mpfb-face.webp', alt: 'A young man made in MPFB with smooth black molded hair, softer skin and simple lighting', note: 'Made for this page to match: same kind of person, framing and background. The hair was tinted black. Nothing was sculpted or repainted by hand.' },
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
        title: 'An MPFB man inside Godot 4.8',
        text: 'This is a real Godot 4.8 screenshot, not a Blender picture. He came in as one .glb file with his clothes, textures and skeleton, and his arms and legs were posed by moving the bones in Godot.',
        pics: [
          { src: 'assets/media/human-makers/mpfb-godot.webp', alt: 'The MPFB man in a blue shirt and jeans, arms out, casting a shadow on the floor in Godot', narrow: true },
        ],
      },
      {
        id: 'versus',
        title: 'Human Generator or MPFB: the details',
        caption: 'Checked on 2026-12-23.',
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
    ],
    takeawaysTitle: 'What to use for what',
    takeaways: [
      'One stylized hero: draw it from several sides, sculpt it in Blender from a base head or a Quaternius body, add a handful of face shapes, then use Quaternius game moves.',
      'A realistic horror game: Rocketbox people with their own moves and Poly Haven lighting. All free. Pay for Human Generator only if the faces are not good enough.',
      'A hangout where characters walk, drink, eat and sit: your own heroes with the Rocketbox moves matched to them.',
      'A street full of different people: Rocketbox first, MPFB when you need somebody who is not in the pack.',
      'An anime hero: VRoid Studio.',
      'Creatures: sculpt or generate the body, then use Mesh2Motion for the moves.',
      'Walls, floors, metal and rock: Poly Haven first, ambientCG second.',
      'Skip for now: Daz (a license per item), CharMorph (no code update since 2024) and MB-Lab (abandoned).',
    ],
    methodTitle: 'How this was tested',
    method: [
      'The moves were matched bone by bone with a Blender script, then exported as .glb and played in Godot 4.8. Four Rocketbox people, one MPFB man and one VRoid sample were tried. The clips are straight from Godot, with no retouching.',
      'The grey heads and hands were made in Blender with one camera and one light. Quaternius and Blender\'s pack were not tried with face movement.',
      'The creatures are Mesh2Motion\'s own models with their own moves, joined in Blender and played in Godot. The website itself was not used.',
      'The material balls were made in Blender with 512 pixel copies of the textures. The real files are much sharper.',
      'The scores are opinions from an AI assistant. They come from running the tested tools and from reading about the others.',
      'MPFB was run from its public source code (version 2.0.18) in Blender 5.3.1. The version on the Blender extensions site may be a little older.',
      'The clothes, hair and skins are the MakeHuman starter assets, which are CC0. The copies used here have smaller textures than the official download, so the real ones can look a bit sharper up close.',
      'One thing to know before you export MPFB to a game: bake the body shape first (the "bake shapekeys" button), and add face shapes after that. Skip it and the body snaps back to its default size while the clothes stay put, with the eyes floating above the head. That happened here on the first try.',
      'The finished man in Godot is 32,966 triangles with everything on, and 7,120 of those are teeth. That is fine for a main character and heavy for a crowd.',
      'The VRoid person is Darkness Shibu, an official sample marked CC0. The .vrm file was renamed to .glb and dropped into Godot with no add-on. The face shapes work but lose their names that way. The free godot-vrm add-on is the proper route and was not tried.',
      'The Poly Haven pictures use small 512 pixel copies of the skies, so the backgrounds are blurrier than the real files.',
    ],
    links: [
      {
        title: 'Rules and licenses',
        items: [
          { label: 'Poly Haven', href: 'https://polyhaven.com/license' },
          { label: 'ambientCG', href: 'https://docs.ambientcg.com/license/' },
          { label: 'ShareTextures', href: 'https://www.sharetextures.com/p/license' },
          { label: 'Human Generator', href: 'https://humgen3d.com/docs/faq/license-faq' },
          { label: 'MPFB', href: 'https://static.makehumancommunity.org/about/license.html' },
          { label: 'Rocketbox', href: 'https://github.com/microsoft/Microsoft-Rocketbox/blob/master/LICENSE.md' },
          { label: 'Daz Interactive License', href: 'https://www.daz3d.com/interactive-license-info' },
        ],
      },
      {
        title: 'Add-ons and plugins',
        items: [
          { label: 'Poly Haven for Blender', href: 'https://polyhaven.com/plugins/blender' },
          { label: 'Poly Haven Lite', href: 'https://extensions.blender.org/asset-libraries/poly-haven/' },
          { label: 'Meshy for Godot', href: 'https://www.meshy.ai/integrations/godot' },
          { label: 'VRM for Blender', href: 'https://github.com/saturday06/VRM-Addon-for-Blender' },
          { label: 'VRM for Godot', href: 'https://github.com/V-Sekai/godot-vrm' },
          { label: 'MetaHuman in Godot (community)', href: 'https://github.com/ibrews/MetaHumanGodot' },
          { label: 'MetaHuman for Blender (unofficial)', href: 'https://github.com/kvriel/MetaHumanForBlender' },
        ],
      },
      {
        title: 'Human Generator',
        items: [
          { label: 'Prices', href: 'https://humgen3d.com/pricing' },
          { label: 'Store page with more pictures', href: 'https://superhivemarket.com/products/humgen3d' },
          { label: 'Game export docs', href: 'https://humgen3d.com/docs/process' },
        ],
      },
      {
        title: 'MPFB',
        items: [
          { label: 'Free hair, clothes and skin packs', href: 'https://static.makehumancommunity.org/assets/assetpacks.html' },
          { label: 'Guides', href: 'https://static.makehumancommunity.org/mpfb/docs.html' },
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
