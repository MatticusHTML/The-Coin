# The Coin - Project Handoff for Claude Code

Written 2026-12-15 from a long chat and voice-call session between Matticus and Claude (web chat app). Read this whole file first. It covers the vision, what already exists, the architecture we talked through, the game ideas, and a technical reference for the first game (Gladiator Arena). Anything marked **(unverified)** came from a quick lookup or from memory and should be checked before you rely on it.

> Update 2026-12-21: the home screen was fully redesigned (gold, a coin you can flip, one list for every game) and The Coin + was folded in. Section 2 below is history. CLAUDE.md describes the site as it is now.

## 0. TL;DR

- Matticus is building **The Coin**, a personal arcade website: a home screen of game tiles, one login for the whole site, shared leaderboards, and later live multiplayer rooms.
- The first game, **Gladiator Arena** (a Totally Accurate Battle Simulator style sandbox in a black-figure Greek pottery art style), is already built as one self-contained HTML file. It is in this zip at `gladiator-arena/index.html`.
- Front end goes on **GitHub Pages**. Backend goes on **Cloudflare**: **R2** (big media), **D1** (database), a **Worker** (login, saves, leaderboards, secrets), and **Durable Objects** (live multiplayer rooms).
- Matticus will send Claude his existing site **The Juke** so the home screen can match its basic layout. Ask him for it (link or files) before designing the home screen.
- He is a prompt-driven builder, not a hands-on developer. Give complete working files, plain-language steps, and copy-paste commands.

## 1. Vision and name

**Name: The Coin.** Decided firmly by Matticus after considering many options. Rejected: The Quarter (he said it sounds like a weird room), The Mint (personal reasons, do not suggest it again). Other names floated and not chosen: Insert Coin (good as a tagline), The Cade, The Cab, The Slot, The Lobby, Pottery Games, The Pit, Odd Cabinet.

- Keep the site name in **one constant** in the code so it is easy to change later.
- **Do not buy a domain yet.** Matticus said he may still change his mind, and switching gets painful once friends have a link and a domain is bought.
- The Coin is the social, shareable site. **The Juke** (his jukebox-style music site, a menu of albums and moods where each opens its own page) is mostly for his private media enjoyment, so it stays separate. **REEL** is another of his best projects. He also mentioned a bigger "hub" page that shows off all his sites, like a cinematic Avengers-style banner with a roster grid of hero tiles (The Juke, REEL, The Coin, and so on). His existing **Codex** (a fighting-game style character select screen) could be the style template for that hub. That hub is a later idea, not the first job.
- Scale: he is not trying to go widely viral, but wants to know the systems protect him if it did (see section 4.6).

## 2. Home screen design (The Coin)

Decisions made in conversation:

1. **Layout like The Juke**: a home screen full of tiles, each tile opens a game page. Matticus will send The Juke so the basic layout can be matched.
2. **Square tiles** that show real gameplay art, so you can tell what is inside. Each tile carries a **coin badge** in the corner. (He first thought coins as the tiles, then agreed square tiles are better at showing what a game is, with the coin as a badge.)
3. **Every game gets its own coin** with its own logo on it. The main site coin has **Matticus's logo built into the coin**. The set should look like one family.
4. **A glass jar of coins** on the home screen: a small physics toy you can shake. Each game you add drops another coin into the jar. Tapping a coin could open that game. Should work on phones (touch and device tilt if available).
5. A short title under each tile so it reads on a phone.
6. **Login icons on tiles**: a small icon meaning "play free without logging in" versus an icon meaning "needs an account" (for shared worlds or games that need a save slot).
7. **One login on the main page**, not per tile. See section 4.4.
8. Visual theme is not decided. The arena's pottery palette is one option, and the coin and jar idea suggests a warm arcade feel. Ask him which direction when you start the home screen, after seeing The Juke.

## 3. What exists today: Gladiator Arena

A browser gladiator arena sandbox, one HTML file, no build step, no assets. Source: `gladiator-arena/index.html` (about 69 KB). This is the exact version that is published as an artifact in Claude as "Gladiator arena".

**Concept**: Pick fighters, drag them onto the field, press Fight, watch them battle, see who wins. Team vs team (Bandits in red against the Holy in white) or free for all (every fighter gets its own random color).

**What Matticus has seen and approved**: the pottery style (black silhouettes on terracotta), drag and drop, trash can, blood and oil, the class lineup, the team designs ("I love the team designs for red and white"), the winner bar. He playtested it and said it was pretty cool.

### 3.1 Controls and flow

- **Mode switch**: Team vs team, or Free for all. In team mode there is a "Placing for" switch (Bandits or Holy). In free for all the team switch is hidden and each placed fighter gets a random color from a shuffled bag of 16 colors; the palette icons show the color of the next fighter to be placed.
- **Place fighters**: tap a card to pick a class and tap the field, or drag a card straight onto the field. Drag a placed fighter to move it. Drag it onto the **trash can** (bottom right of the field) to remove it.
- Max **40 fighters**. Any number of each class (the Skelebot used to be limited to one; Matticus asked for that to be removed).
- **Fight / Reset / Clear / Speed 1x-2x-3x / Sound on-off** buttons.
- **Winner bar**: a strip below the field (not an overlay, so the final frame stays visible) with the title, a subtitle, and buttons **Rematch**, **Edit fighters**, **Save screenshot**. In free for all the title reads like "Sky Shieldbearer wins" with the subtitle "Last one standing".
- **Save screenshot** composes the final field frame plus a caption bar (winner title, subtitle, "GLADIATOR ARENA") into a PNG. Inside Claude's artifact viewer it uses the viewer's `downloads` capability; on a touch device it opens the share sheet; otherwise it triggers a normal anchor download. In your own repo the plain anchor download path is what will run.

### 3.2 Classes (14)

Numbers are base units at the reference scale (field fighter height 66); everything is multiplied by a scale factor `k` on screen. `cd` is attack cooldown in seconds.

| Class | HP | Dmg | Range | Speed | CD | What it does |
|---|---|---|---|---|---|---|
| Swordsman | 100 | 13 | 36 | 64 | .75 | Balanced |
| Skirmisher | 85 | 12 | 62 | 62 | .9 | Spear, small round shield (blocks 20%), 2 throwable javelins (16 dmg, range 230) |
| Shieldbearer | 150 | 9 | 36 | 44 | 1.0 | Blocks 60% of frontal damage, big shield bash knockback |
| Dagger dancer | 68 | 6 | 30 | 96 | .65 | Two quick strikes per attack, 28% dodge |
| Brute | 190 | 30 | 44 | 40 | 1.5 | Slow, huge hits, bigger body |
| Archer | 62 | 11 | 240 | 54 | 1.3 | Long range arrows |
| Ranger medic | 78 | 9 | 210 | 58 | 1.5 | Crossbow. Heals allies (30% max HP per kit) and revives downed allies. 6 kits |
| Netfighter | 92 | 12 | 58 | 56 | .95 | Throws a net (range 140, 7 s cooldown) that roots a target for 2.2 s, then stabs with a trident |
| Pot thrower | 80 | 11 | 36 | 58 | 1.0 | Lobs 6 clay pots (11 dmg splash, range 210) that shatter and daze for 0.7 s. Club when out of pots. Kites a little |
| Fire mage | 74 | 8 | 215 | 54 | 1.25 | Fire orb. Burn 7 dps for 3.6 s. Burn ignores block and dodge. A "melter", not a striker |
| Ice mage | 66 | 6 | 215 | 54 | 1.4 | Ice bolt. Slows for 3.2 s (half move speed, attacks 0.6x speed) |
| Pankratiast | 105 | 6 | 30 | 66 | .62 | Bare-fisted frenzy. Combo stacks up to 5; each stack cuts cooldown 10%; loses a stack when hit |
| Discus thrower | 84 | 16 | 220 | 58 | 1.25 | Piercing disc through a line of enemies, damage drops 15% per target |
| Skelebot | 85 | 17 | 42 | 50 | .8 | Robot skeleton. Bleeds oil instead of blood, robot noises, clang sounds |

Origin notes: Pot thrower (the throwable pot idea, shatter and stun), Fire mage and Ice mage were requested by Matticus. The Netfighter was approved by him earlier ("net slows"). The Pankratiast and Discus thrower are Claude's own additions, since he asked for "two more classes, cool, not overpowered".

### 3.3 Mechanics worth knowing

- **Fixed simulation step** of 1/60 s, canvas 2D renderer, Web Audio synthesized sounds (no audio files).
- AI: each fighter targets the nearest enemy (in free for all, anyone), moves into range, attacks. Ranged units kite slightly. Pot thrower leads its throws based on target velocity.
- **Heavy hits** (crits) spawn blood particles and floor stains. Skelebot bleeds oil.
- **Corpses stay solid on the field until Reset/Rematch**, to keep the battlefield feel.
- **Downed rule (team mode only)**: a hit that would nearly kill (HP lands between 0 and -22% of max) instead leaves the fighter at 3% HP and downed. A downed fighter bleeds out after 12 s. The **Ranger medic** can walk over and revive them (about 1.6 s, costs kits, returns about 35% HP). Medic heals also cure burning.
- **Status effects**: burn (ticks every 0.5 s, ignores block, dodge and flinch), slow, root (net), daze (pot), combo (Pankratiast). Downing a unit clears all statuses.
- **Team looks** (art): Bandits have red spiky hair, a face cloth, a bandanna, a bandolier, rags and spiked red shields. Holy have a halo, a circlet, a sash and sunburst shields. Free for all uses a plain look with the unit's random color on its ring and HP bar.
- Winner is the last team (or last fighter) standing; downed units count as out.

### 3.4 Art rules (the black-figure pottery style)

- Palette: ink `#1a0f0a`, clay `#c8662c`, deep clay `#a9501f`, panel `#2a1a12`, line `#4a2f20`, cream `#f1e6d2`, ivory `#f4ead2`, red `#d2402e`. Everything on the field is **black silhouettes on terracotta**, with cream and one accent color for details. A Greek **meander band** runs along the top and bottom of the field.
- Fonts: **Marcellus SC** for headings and **Alegreya Sans** for body, loaded from Google Fonts (needs network).
- Figures are drawn in code at a 180-unit-tall coordinate space facing +x, then scaled and mirrored. Helper functions: `poly`, `stroke`, `disc`, `arm`, `leg`, `phase3` (attack phase interpolation), `potShape`, `emblem`, `teamMarks`. Keeping all art in code keeps every sprite consistent.

### 3.5 Code map (single IIFE in one file)

- `TYPES` and `ORDER` (class data), `TEAMS`, `PAL` (FFA color palette), `MAXU` (40).
- `addUnit`, `step` (AI and status handling), `strike` (attacks and projectiles), `hurt` (damage, blocks, dodges, downs), `healUnit`, `reviveUnit`, `medicStep`.
- Projectile loop over `arrows` (arrows, javelins, pots, fire, ice, discs, nets all share it, distinguished by `kind`).
- `drawFigure`, `drawUnit`, `drawStatus`, `drawProj`, `stepFx` (particles).
- `finish()` (winner logic), `shotCanvas()` and `saveShot()` (screenshot), `syncUI`, pointer-event drag and drop with pointer capture.
- Sounds: `tone(f0,f1,dur,type,vol,delay)` and `noise(dur,vol,hp)` primitives with `sfxShatter`, `sfxSwish`, `sfxFire`, `sfxIce`, `sfxClang`, `sfxZap`, `sfxDeath`.
- **Debug hook**: `window.__arena = { units(), state(), step, startFight, addUnit, hit }`. Used by the headless tests (Playwright with Chrome, `--no-sandbox`, tall 1500 px viewport so clicks do not scroll the page; run simulations by calling `step(1/60)` in a loop).
- **Claude-artifact-only bits that are harmless elsewhere** and can be removed in the repo: the `<meta name="claude:search">` tag, the `window.claude.hot` snapshot/restore code (guarded), and the `claude.use('downloads')` branch in `saveShot` (guarded, falls back to normal download).

### 3.6 Balance snapshot

Test: 4v4 squad fights (sword + shield + archer + X, versus the same with a second sword), 50 fights per class, win rate of the X squad (50 means even; roughly plus or minus 7):

Swordsman 51, Skirmisher 56, Shieldbearer 98, Dagger 56, Brute 98, Archer 8, Medic 30, Netfighter 56, Pot 60, Fire 78 (then trimmed slightly: burn 8 to 7 dps), Ice 50, Pankratiast 42, Discus 66, Skelebot 58.

Takeaways: the new classes are in a healthy range. Ranged units lose one-on-one to melee but hold up in squads. **Shieldbearer and Brute are probably overtuned and Archer undertuned**; those are the original classes and were not touched. A proper balance pass is a good future task. Matticus's guidance was "cool and not overpowered".

### 3.7 Not built yet (pinned or ideas)

- **Custom character area** where you can swap a fighter's sword, shield and gear. Matticus said it can wait.
- Replace synthesized sounds with real ones (ElevenLabs sound effects) and add an announcer (voice lines), plus music.
- A balance pass (section 3.6).
- Possible: more classes, more modes, a score or win-streak board once login and leaderboards exist, sharing a saved lineup by link.

## 4. Architecture plan (as discussed)

### 4.1 Hosting

- **Front end: GitHub Pages.** Static files in a GitHub repo. Matticus already works with GitHub; the plan is to create the repo first, then drop in the arena file.
- Small sprites and icons can live in the repo. **Large media (music, voice lines, big images) goes in R2** and is loaded by link. R2 has no egress fees, which is why it suits streaming media. **(check current Cloudflare pricing and free tier limits)**

### 4.2 Cloudflare pieces and what each is for

| Piece | Role |
|---|---|
| **R2** | Object storage for media: music, voice lines, large generated images |
| **D1** | SQL database: accounts, saved teams, game saves, records, leaderboards |
| **Worker** | Backend code: login, saving, leaderboards, checking scores so players cannot fake them, holding secrets such as API keys |
| **Durable Objects** | One small "mini server" per live match or co-op party, defined inside the Worker, connected via WebSockets |

- The Cloudflare connector available in Claude's chat can **create D1 databases, run SQL queries, and create R2 buckets**, and can **read and list Workers**, but it appeared **not to be able to deploy Worker code**. So: Worker and Durable Object code is written and deployed from Claude Code on Matticus's PC using Cloudflare's own tool (Wrangler).
- Matticus will need to create the Cloudflare resources (or let Claude create D1 and R2 through the connector) and generate separate API keys. He plans **separate API keys per project**.

### 4.3 Dev workflow

- Run a **local dev server** (Vite is the usual pick) so saving a file refreshes the browser tab automatically, with no push needed. Push to GitHub only when he likes the result. He asked about an "executable on my desktop that refreshes as updates come in"; the dev server is the answer, no executable needed.
- Claude Code in the repo is the better place to watch big builds (files change and the live preview refreshes), compared with chat artifacts which only show finished versions.
- Once the code grows, split the single-file games into separate HTML, CSS and JS files. The arena is currently all in one file by design.

### 4.4 Accounts and saves

- **One login on the main page.** Every game reads the same account. No per-tile logins.
- **Guests can always play.** Games can be tagged "free, no login" or "needs account" (tile icon, see section 2).
- Every game saves through **one shared save function**: as a guest it writes to the browser's local storage; when logged in it writes to D1, so progress follows the player to any device.
- Passwords must be hashed; use the Worker for auth. Pages and the Worker live on different origins, so plan CORS and cookie settings (a custom domain with an `api.` subdomain makes this easier). **(note from Claude, not discussed in the chat)**

### 4.5 API keys and secrets (important rules)

- **Never put an API key in a game file, in the repo, or in chat.** Matticus said he will make new, separate keys per project.
- For **pre-generating assets on his PC** (images, music, voices, trivia questions): keys sit in a local `.env` style file that is in `.gitignore`. Claude Code reads the file, generates the assets, and the finished files are uploaded (to the repo or R2). The live site never touches those APIs.
- For **live AI inside a game** (for example a chatbot or fresh trivia on any topic): the key goes in a **Worker secret**, and the game calls the Worker, never the AI service directly. This costs money per game played, so rate limit it.
- Anything that matters for fairness (score checking, login) lives in the Worker, because **front-end code cannot be hidden**: anyone can view the source of a browser game.

### 4.6 Safety if it grows

- Cloudflare handles heavy traffic fine. The real risks are a surprise bill and strangers abusing chat or logins.
- Set **spending alerts and rate limits**, hash passwords, add **report and mute** options if chat exists.
- Validate scores server side before they hit a leaderboard.
- If it takes off: add terms and privacy pages. Matticus was told Claude is not a lawyer; get proper advice if it becomes real.

## 5. Asset pipeline

**Images and art**
- Two approaches: (a) **drawn in code** like the arena sprites (every piece follows the same rules for color, outline and shape, so a set matches very well, but it looks simpler than image-generator art), or (b) an **image generator API** for item icons, weapon art and loot illustrations. Generate a batch in one consistent style and save the files in the game.
- To avoid style drift: write a **style guide** for the set and use the **same prompt wording** every time. For the pottery look: black silhouettes on terracotta.
- Small sprites in the repo; large images in R2.

**Voices, sound effects, music**
- **ElevenLabs** (Matticus is considering it): voices are its strongest area (announcer lines, character barks, narration); it has a sound effects generator (good for sword clangs and pot smashes, results vary so generate a few takes); music is fine for background loops but weaker than Suno.
- Licensing **(unverified, check their terms and pricing pages)**: the free plan reportedly has no commercial license and requires credit; paid plans reportedly allow commercial use, with indie games looking covered and large studios excluded. One source listed the cheapest paid plan at about $6 per month, and music at roughly $0.15 per minute through the API. A bare pay-as-you-go top-up on a free account may not carry commercial rights.
- **Suno** is best for finished songs with vocals, but has **no public API**; tracks are made by hand there and uploaded. **Lyria** (Google) was also mentioned as an option for generated music.
- Matticus only wants Claude to **generate assets ahead of time**, not to call music APIs live from the game.

**3D (only if a game needs it, for example a haunted house)**
- Claude can write code (Three.js) that builds simple **low-poly** shapes such as furniture, doors and basic figures, but not detailed sculpted characters.
- For real 3D models, use a text-to-3D or image-to-3D service with an API: **Meshy** (tops most rankings for game-ready props and characters; text-to-3D, image-to-3D, texturing, auto-rigging), **Tripo** (clean geometry, cheap drafts), **Hunyuan3D** (open option). One test priced a Meshy model at about $1.20 **(unverified)**. Ready-made asset packs are another option.
- Image generators make pictures, not real 3D models.

**Trivia questions**
- Pre-generate a few hundred questions, **spot-check them**, and store them in D1. Cheaper models such as DeepSeek can generate them (Matticus likes that it is cheap) but accuracy matters since a wrong answer key ruins a quiz. DeepSeek's current pricing was not looked up **(check)**.

## 6. Game roadmap and ideas

Items Matticus reacted to positively are marked with a star. The order below is a suggestion, not his decision.

1. **Gladiator Arena** - built (section 3). First game on the site.
2. ★ **Tic tac toe room** - the first multiplayer test. Tiny rules, two players, proves the whole live setup (one Durable Object per match, a friends-only room code to challenge someone). Then ★ **chess room** reuses the same plumbing. Other turn-based room games floated: checkers, Connect Four, Battleship, dots and boxes.
3. ★ **Leaderboard mini game** he can share with friends so they all try to beat a score. Simplest backend: one Worker plus one D1 table.
4. ★ **Trivia night** - a live scoreboard. Start with stored pre-generated questions (no live API, no per-round cost).
5. ★ **Dungeon crawler** - challenge floors up to about 100, floors generated by formulas, a boss every ten floors, save the furthest floor to the leaderboard. **Solo first, with co-op for up to 4 in mind** (co-op is the step that needs Durable Objects). He has not decided between live (real-time) and turn-based; turn-based is much easier for phones and later multiplayer, live is flashier but needs more tuning. Standard systems: health, mana, cooldowns, damage formulas, loot tables, status effects (the arena already uses several). Balance needs playtesting with him. A save slot per account fits this game perfectly.
6. ★ **Tower defense** - pottery-style defenders holding a gate (fits the arena art).
7. ★ **Haunted house escape** - he was unsure between WASD and point and click. Recommendation: **2D point and click**, ideally tapping to move between **fixed camera views of each room** (the old Resident Evil style), with spooky art and sounds from ElevenLabs. First-person 3D with Three.js is possible but a bigger build and heavy on phones.
8. Other ideas floated by Claude and not yet chosen: a shared pixel canvas everyone paints (like r/place), a daily puzzle with a shared leaderboard (like Wordle), a pet arena, a drawing and guessing game (best group night with friends), a card-battler dungeon (turn-based, great on phones), a cozy fishing sandbox, crazy eights.
9. **An original RPG-maker style idea** for the browser. Matticus asked how much he would have to guide Claude. Answer given: he describes the vision, Claude drafts the design and a first playable, and he steers by playing and giving notes. For watching progress live, Claude Code in the repo is better than an artifact. RPG Maker MZ has Claude Code connectors (open source on GitHub, free; one paid at about $5 **(unverified)**) but it builds a downloadable game, not a browser one, so it would not live on The Coin. RPG Maker's own price was not checked.

## 7. Suggested build order for Claude Code

1. Create the GitHub repo. Add this handoff, `CLAUDE.md`, and the arena at `games/gladiator-arena/index.html` (works as is by opening it or serving it statically).
2. Set up the local dev server so edits refresh live.
3. Ask Matticus for The Juke (link or files), then build the **Coin home screen**: square tiles with coin badges, the glass jar of coins, login and free icons, the site name in one constant. Arena is the first tile.
4. Add the shared **save function** (guest local storage first, D1-backed later).
5. Set up Cloudflare: D1 database, R2 bucket, a Worker with login and leaderboard endpoints. Keys go in local `.env` (ignored by Git) and Worker secrets.
6. Add a leaderboard mini game as the first online feature, then tic tac toe with a Durable Object to prove live rooms.
7. Then pick from the game list with Matticus. Pre-generate media assets on his PC as needed.

## 8. Open decisions (ask Matticus when relevant)

- Visual direction of The Coin home screen (after seeing The Juke).
- Dungeon crawler: live or turn-based? Solo only at first?
- Which game comes second, tic tac toe or the leaderboard mini game?
- Whether to use ElevenLabs (and which plan), once he checks pricing and license terms.
- Domain name and when to buy it (not yet).
- Whether the arena's pinned custom character area should come soon or wait.
- Style template for the future hub page that shows all his sites.

## 9. Things said in the chat that you should double check

- All prices and license terms mentioned (ElevenLabs, Meshy, DeepSeek, RPG Maker MZ connectors).
- Cloudflare plan limits for Durable Objects and WebSockets on the free tier.
- The claim that the Claude chat's Cloudflare connector cannot deploy Workers (Claude Code with Wrangler is the planned route either way).
- Claude plans: Matticus asked about $20 versus $100 plans. As far as Claude knew there is no plan between those two, and chat and Claude Code share one usage pool; building with Sonnet and saving Opus for reviews was suggested to save usage. Treat as unverified.

## 10. How to work with Matticus

- He works by voice and chat, often from his phone or while commuting, so keep your messages short and plain.
- Casual, enthusiastic, direct. He wants honest feedback, not hedging or flattery.
- Prefers **momentum over clarifying questions**: make a sensible call, say what you chose, and deliver a complete working version.
- **No em dashes** in anything you write for him or put in his content (use plain hyphens).
- Explain commands and steps plainly. He calls himself a "vibecoder", so he drives with prompts rather than writing code.
- He likes seeing results fast, then steering with notes.
