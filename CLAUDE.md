# The Coin (project instructions)

Read HANDOFF.md first. It has the vision, architecture plan, game roadmap, and a technical reference for the first game (games/gladiator-arena).

## Project in one paragraph
The Coin is Matticus's personal arcade website: a home screen of game tiles (each with a coin badge), one login for the whole site, shared leaderboards, and later live multiplayer rooms. Front end on GitHub Pages. Backend on Cloudflare: R2 (big media), D1 (database), a Worker (login, saves, leaderboards, secrets), Durable Objects (live rooms). First game: Gladiator Arena.

## Rules
- Never put an API key, token, or password in the repo, in game files, or in chat. Keys live in a local .env file that is in .gitignore, and in Worker secrets. Matticus uses separate keys per project.
- Keep the site name in one constant so it can change later. Do not buy or wire up a domain yet.
- The live front end never calls an AI or media API directly. Assets are generated ahead of time on his PC and uploaded. If a game needs live AI, it goes through the Worker with rate limits.
- Anything that must be fair (login, score checking) happens in the Worker, not in front-end code.
- Every game saves through one shared save function: guest uses local storage, logged-in user uses D1.
- Deploy Worker and Durable Object code from here with Wrangler. The Cloudflare connector in Claude chat cannot push Worker code.
- Set up a local dev server (for example Vite) so saving a file refreshes the browser. Push to GitHub only when he is happy.

## How the site is laid out (since the 2026-12-21 redesign)
- There is one site, The Coin. "The Coin +" is gone. The pages in `plus/` only forward old links, so keep them.
- Every game and read is one entry in `assets/library.js`. Its `tags` (browser, pc, mobile, soon, read) decide the colored tag and the filter buttons. Most entries will be downloads, not browser games.
- `index.html` is the home page, `game/?g=<id>` is a game's page (trailer, screenshots, downloads, versions), `read/?i=<id>` is a read.
- A read can be a sound comparison (`pairs`, see Suno vs ElevenLabs) or a guide with links, pictures, silent clips, scorecards, tool boxes, lists and tables (`topLinks` or `priceLinks`, `prices`, `sections`, `links`, `jump`, see The 3D toolbox). Both are built by `assets/read.js`. In The 3D toolbox every tool needs a price tag (Free, Half free, Paid): add it to `priceLinks` and `prices`, and keep free ones first.
- A step by step guide uses `parts` (see Make your own game character). Each part names its `program`, gets a `color`, `get` download buttons and a bar that stays on screen. Its sections are lists of `blocks`: `steps`, `text`, `points`, `tip`, `pics`, `code`, `library` (links with a price tag), or a table with `cols` and `rows`. In a block, `**bold**` marks what to click and backticks mark what to type.
- The picture viewer on a game's page (`mountGallery` in `assets/game.js`) has buttons, arrow keys, swipe and a large view. The arrow keys must keep leaving the video, text fields and the login window alone.
- `assets/config.js` holds the name, logo, coin, the password notice words, and `SHOW_JAR` (the coin jar is hidden, not deleted).
- Neon Racers and Grid Defenders are "Coming soon" pages (tag `soon`, `status`). Matticus said no exe, zip or download of either one anywhere: not on the site, in the repo or in the bucket. No Wishlist button either.
- Never show a working download button for a file that is not uploaded: keep `ready: false` until it is.
- PC games over 100 MB cannot go in this repo (GitHub limit). Zips go in the R2 bucket `the-coin` under `games/<id>/<version>/`. A new version gets a new folder, never overwrite an old zip. The upload key is outside the repo, read it at run time and never print it.
- The Marble Hunter 0.2.0 was exported from GODOT-AI-Experiments, commit 7d98a35.
- Admin: `users.role` in the database, checked by `requireAdmin()` in the Worker. The page only shows a badge. `worker/migrations/` has the change for the live database, run it before deploying the Worker.
- Passwords are stored only as salted hashes. Never store or log readable ones, whatever the pop-up says.

## Working with Matticus
- He is a prompt-driven builder. Give complete working files, short plain explanations, and copy-paste commands.
- Prefer momentum over clarifying questions: make a sensible call, say what you chose, deliver something that runs.
- Be direct and honest. No flattery, no hedging.
- No em dashes in anything you write for him or put in his content. Use plain hyphens.
- Ask him for The Juke (link or files) before designing the home screen, so the layout can match.
