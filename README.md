# Decodify — Echoes of the Lost Realms

> A 2D browser platform adventure where forgotten worlds answer only to those who learn to shift the echo.

**Decodify — Echoes of the Lost Realms** is a complete, playable platform game built with **Phaser 3**, **TypeScript**, and **Vite**. Guide the hero through the Meadow World, reveal paths that do not exist until you call them, and descend into the Lava Realm to face the Flame Orbs.

| Submission resource | Link |
| :--- | :--- |
| Playable game | <https://decodify-nine.vercel.app> |
| Source repository | <https://github.com/tosamia/Decodify> |

**Status:** Playable hackathon submission · 2 worlds · 3 levels · Custom Echo Shift mechanic · Custom Flame Orb enemy

---

## Project Overview

Decodify is a side-scrolling platformer that runs directly in the browser. The game pairs familiar run-and-jump controls with **Echo Shift**, a timed ability that reveals hidden platforms and opens alternate routes. Players collect coins, stomp enemies, avoid hazards, ride moving platforms, and reach the goal before running out of lives.

The experience is structured as a short adventure with a clear difficulty curve:

- **First Steps** teaches the core movement and combat loop.
- **The Toolkit** introduces Echo Shift and hidden-platform traversal.
- **The Burning Depths** tests those skills in the Lava Realm against a new enemy type.

### Objectives

- Deliver a complete, polished browser game with a clear start-to-finish flow.
- Introduce one distinctive mechanic that changes how levels are read and traversed.
- Expand the game with a new world, enemy, level layout, and visual identity.
- Keep the codebase maintainable through typed data-driven levels, reusable systems, and automated checks.
- Preserve readable controls, fair progression, and strong gameplay feedback.

---

## Main Features

- **Three handcrafted levels across two worlds** — Meadow World and the Lava Realm.
- **Echo Shift traversal mechanic** — reveal hidden platforms for 5 seconds, then wait through a 10-second cooldown.
- **Custom Flame Orb enemy** — a floating Lava Realm threat with smooth patrol movement.
- **Responsive platforming controls** — acceleration and deceleration, variable jump height, coyote time, and a jump buffer.
- **Classic platformer interactions** — coins, stompable enemies, springs, spikes, one-way platforms, and moving platforms.
- **Hidden platform routes** — faint ghost outlines that become fully visible and solid while Echo Shift is active.
- **NPC dialogue** — friendly characters and a Lava Realm guardian provide context and hints.
- **Progression and persistence** — three lives, coin and score tracking, level unlocking, best-level records, and local save progress.
- **Readable HUD** — live coin count, score, lives, level name, Echo Shift status, and contextual hints.
- **Clear game flow** — title screen, level select, pause menu, level results, game over, retry, and next-level navigation.
- **Gameplay feedback** — particles, camera shake, screen flashes, animations, activation effects, and toast messages.
- **Responsive display** — the Phaser canvas scales to fit the browser, with on-screen movement and jump buttons on touch devices.
- **Developer tooling** — live physics tuning panel, level validation, unit tests, end-to-end smoke tests, type checking, and production builds.

---

## Playable Worlds and Levels

Progress is linear: completing **1-1** unlocks **1-2**, and completing **1-2** unlocks **2-1**. The Level Select screen displays locked levels and personal best results for completed stages.

| World | Level | Theme | Gameplay focus |
| :--- | :--- | :--- | :--- |
| Meadow World | **1-1 — First Steps** | Meadow | Movement, jumping, coins, Walker enemies, springs, spikes, and the goal |
| Meadow World | **1-2 — The Toolkit** | Dusk | Echo Shift, hidden platforms, moving platforms, NPC dialogue, and expanded platforming |
| Lava Realm | **2-1 — The Burning Depths** | Lava | Flame Orbs, broken platform gaps, moving platforms, hazards, and coin routes |

### Meadow World

**1-1 — First Steps** introduces the basic platforming loop. Players learn to move, jump, collect coins, avoid spikes, use a spring, navigate one-way platforms, stomp Walker enemies, and reach the exit.

**1-2 — The Toolkit** is the mechanic-focused level. It introduces Echo Shift and hidden platforms, adds a moving platform over a gap, expands the coin routes, and includes the Keeper NPC alongside additional enemies and hazards.

### Lava Realm

**2-1 — The Burning Depths** is the final level and the game's strongest challenge. It introduces the Lava Realm visual theme, three Flame Orb enemies, broken platform gaps, moving platforms, spike hazards, and a new guardian NPC. The level combines timing, route planning, and careful jumps to close the adventure.

---

## Echo Shift

Echo Shift is Decodify's signature gameplay mechanic. It temporarily reveals hidden platforms, allowing the player to cross routes that are otherwise invisible and intangible.

### How it works

| Property | Behaviour |
| :--- | :--- |
| Input | **E** |
| Active duration | **5 seconds** |
| Cooldown | **10 seconds** |
| Effect | Hidden platforms become visible and solid |
| HUD status | `ECHO: READY (E)`, `ECHO: ACTIVE Xs`, or `ECHO: COOLDOWN Xs` |
| Feedback | Activation flash, particles, camera shake, expiry effect, and toast messages |

- Hidden platforms are inactive before activation and after the effect ends.
- The ability cannot be activated again until the cooldown has finished.
- The HUD continuously shows whether Echo Shift is ready, active, or cooling down.
- In levels without hidden platforms, activating Echo Shift does not start the timer; the game shows a message and the ability remains ready.
- Echo Shift is introduced and used for route solving in **1-2 — The Toolkit**.

Echo Shift is designed to reward planning. Players must decide when to reveal a route, move quickly enough to use it, and account for the cooldown before attempting the next hidden section.

---

## Custom Enemy and Mechanics

### Flame Orb

The **Flame Orb** is a custom Lava Realm enemy implemented for this submission.

- Floats in place without gravity.
- Patrols around its spawn point using smooth horizontal and vertical oscillation.
- Rotates slightly while moving, giving it a living, ember-like presence.
- Can be defeated by stomping it from above.
- Awards **250 points** when destroyed.
- Appears three times in **2-1 — The Burning Depths**, where it creates timing and positioning challenges around platform gaps.

### Lava Realm Theme

The Lava Realm uses a dedicated visual identity with a dark sky, ember-coloured background layers, molten hills, and warm accents. The theme is integrated into the level background and generated game art, making the final level visually distinct from the Meadow World.

### Hidden Platforms

Hidden platforms are a level-authoring feature as well as a gameplay mechanic. During normal play they show only a faint ghost outline and stay non-solid; while Echo Shift is active they become fully visible and collidable. This creates routes that exist only when the player actively uses the ability.

### Supporting Mechanics

- **Moving platforms** carry the player and create timing-based traversal.
- **Springs** launch the player to higher routes.
- **Spikes** act as hazards and restart the level after a life is lost.
- **One-way platforms** support vertical route design.
- **Stomp combat** rewards precise jumps with score and a bounce.
- **Coins and scoring** encourage exploration and replaying levels for better results.
- **NPC dialogue** adds world-building and hints.
- **Visual and camera feedback** reinforces collecting, stomping, taking damage, activating Echo Shift, and completing a level.

---

## Controls

| Action | Input |
| :--- | :--- |
| Move | `A` / `D` or Left / Right arrows |
| Jump | `Space`, `W`, `Z`, or Up arrow |
| Echo Shift | `E` |
| Pause / resume | `Esc` or `P` |
| Restart level | `R` |
| Unlock all levels | `U` on the Level Select screen |
| Tuning panel | `~` (backtick) |
| Erase saved progress | Press `R` twice on the title screen |
| Level Select navigation | Left / Right to select, `Enter` or `Space` to play, `1`–`9` for quick play, `Esc` to go back |
| Result screen | `Enter` to continue or start the next level, `R` to retry, `Esc` for Level Select |

On touch devices, on-screen buttons appear automatically for **move left**, **move right**, and **jump**. Echo Shift remains a keyboard action.

---

## Technologies Used

| Technology | Role |
| :--- | :--- |
| **Phaser 3** | 2D game engine, scenes, rendering, input, tweens, and particles |
| **TypeScript** | Typed game logic, level data, and shared interfaces |
| **Vite** | Development server, hot reload, and production bundling |
| **HTML5 Canvas** | Browser rendering target through Phaser |
| **Phaser Arcade Physics** | Player movement, collisions, enemies, platforms, and hazards |
| **Vitest** | Unit tests for shared logic and save systems |
| **Playwright** | End-to-end browser smoke tests |
| **tsx** | Level validation and submission-check scripts |
| **Prettier** | Consistent code formatting |
| **LocalStorage** | Saved progress and personal bests |
| **Git and GitHub** | Version control and project hosting |

The game itself has one runtime dependency: **Phaser 3**. Everything else is development and testing tooling. No backend service or API key is required to run the submitted game.

---

## Installation and Local Setup

### Prerequisites

- **Node.js 22.12 or newer** — verify with `node -v`
- **npm** — included with Node.js
- A modern browser such as Chrome, Edge, Firefox, or Safari

### Run locally

```bash
git clone https://github.com/tosamia/Decodify.git
cd Decodify
npm install
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173`.

> **Windows PowerShell note:** if `npm` is blocked by the script execution policy, use `npm.cmd` instead, or run the command from Command Prompt or Git Bash.

### Production build

```bash
npm run build
npm run preview
```

`npm run build` type-checks the project and writes the production bundle to `dist/`. `npm run preview` serves that build locally, normally at `http://localhost:4173`.

The game is fully client-side and does not require environment variables or a backend server.

---

## Project Structure

```text
.
├── index.html                 Browser entry point and game container
├── package.json               Scripts and dependencies
├── vite.config.ts             Vite development and build configuration
├── vitest.config.ts           Unit-test configuration
├── playwright.config.ts       End-to-end test configuration
├── public/
│   ├── assets/                Optional demo character PNGs
│   └── audio/                 Optional audio directory (game is silent by default)
├── scripts/
│   ├── validate-levels.ts     Level JSON validator
│   └── verify-submission.ts   Pre-submission check used by npm run check
├── src/
│   ├── main.ts                Phaser configuration and scene registration
│   ├── types.ts               Shared data and event types
│   ├── config/                Game constants, physics tuning, and themes
│   ├── content/               Player specification and entity registration
│   ├── core/                  Event bus, registry, textures, animations, backgrounds
│   ├── data/legend.ts         Map-character to tile-kind rules
│   ├── entities/
│   │   ├── Player.ts          Character controller with coyote time and jump buffer
│   │   ├── Enemy.ts           Shared enemy base class
│   │   ├── Coin.ts            Collectible coin
│   │   ├── Goal.ts            Level exit
│   │   ├── Npc.ts             Dialogue character
│   │   ├── MovingPlatform.ts  Moving platform behaviour
│   │   ├── Spikes.ts          Hazard
│   │   ├── Spring.ts          Launch pad
│   │   └── enemies/
│   │       ├── Walker.ts      Ground enemy
│   │       └── FlameOrb.ts    Custom floating Lava Realm enemy
│   ├── levels/
│   │   ├── worlds.ts          World and level registry
│   │   ├── world1/            First Steps, The Toolkit, and level template
│   │   └── world2/            The Burning Depths
│   ├── scenes/                Boot, Title, Level Select, Game, HUD, Pause, Result
│   ├── systems/               Input, game state, save data, level building
│   ├── ui/                    Buttons, touch controls, and tuning panel
│   └── utils/                 Math helpers and level validation
├── tests/
│   ├── unit/                  Vitest unit tests
│   └── e2e/                   Playwright smoke tests
└── docs/                      Design, level-format, tuning, and extension notes
```

---

## Testing and Validation

Run the full submission check before submitting:

```bash
npm run check
```

This verifies the **Decodify** identity, scans `src/` for hardcoded API keys, and runs level validation, type checking, unit tests, and a production build.

| Command | What it does |
| :--- | :--- |
| `npm run dev` | Start the Vite development server with hot reload |
| `npm run build` | Type-check and build the static game into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Run `tsc --noEmit` |
| `npm test` | Run Vitest unit tests once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run test:e2e` | Build, preview, and run Playwright smoke tests |
| `npm run validate` | Validate every level JSON file |
| `npm run check` | Run the identity check, secret scan, validation, typecheck, unit tests, and build |
| `npm run format` | Format the project with Prettier |

### Automated coverage

- Unit tests cover movement math, the entity registry, save persistence and migration, and level validation.
- Playwright smoke tests confirm that the game boots, starts **1-1**, accepts movement input, completes a level, unlocks **1-2**, and starts the next level without runtime errors.
- The level validator checks rectangular maps, unknown legend characters, spawns inside solid tiles, missing goals, and malformed level data. The validation CLI also detects duplicate level IDs.

For the end-to-end tests, install the browser once:

```bash
npx playwright install chromium
npm run test:e2e
```

The Playwright configuration builds the game and serves the production preview automatically, so no separate server needs to be running.

---

## Deployment

The production build is a static site and can be hosted on any static platform.

1. Build the game:

   ```bash
   npm run build
   ```

2. Deploy the generated `dist/` directory.

### Vercel

- Import the repository.
- Use the **Vite** framework preset.
- Build command: `npm run build`
- Output directory: `dist`

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`

### GitHub Pages

- Build the project and publish the contents of `dist/`.
- The Vite configuration uses `base: './'`, so relative asset paths work without a separate GitHub Pages base path.

No server-side runtime, database, or environment variables are required for the submitted game. Do not commit `.env.local` files or real provider keys.

After deployment, update the **Playable game** link at the top of this README if the public URL changes.

---

## Hackathon Contributions and Development Highlights

Decodify was developed for the **Decode December: Online Preliminary Hackathon** as a complete platform adventure rather than a technical demo.

### Key contributions

- Designed and integrated a third playable level, **2-1 — The Burning Depths**, with its own route structure, coin placement, hazards, and goal.
- Created the **Lava Realm** world entry and visual theme, including ember-toned backgrounds and generated art.
- Implemented the **Echo Shift** mechanic with a 5-second active window, 10-second cooldown, HUD state reporting, activation effects, and hidden-platform collision handling.
- Added the **hidden platform** tile type and applied it to **1-2 — The Toolkit** as a new traversal layer.
- Created the **Flame Orb** custom enemy with gravity-free patrol movement, rotation, stomp vulnerability, and scoring.
- Expanded **1-2 — The Toolkit** with hidden-platform routes, a moving platform, additional collectibles, enemies, and clearer player guidance.
- Added and refined gameplay feedback through particles, camera shake, screen flashes, toast messages, and level hints.
- Connected the new content to the existing progression, save, level select, pause, result, and replay systems.
- Preserved the data-driven level format, typed systems, level validation, and automated test workflow.

### Reviewer quick path

1. Start the game and enter **1-1 — First Steps** to try the core movement and combat loop.
2. Continue to **1-2 — The Toolkit** and press **E** to reveal the hidden platforms with Echo Shift.
3. On the Level Select screen, press **U** to unlock every level immediately.
4. Enter **2-1 — The Burning Depths** to face the Flame Orbs in the Lava Realm.

---

## Future Improvements

- Add more worlds and levels, including cave and ice-themed environments.
- Add an on-screen Echo Shift button for touch-only players.
- Introduce original music, sound effects, and ambient world audio.
- Expand the enemy roster with new behaviours and a dedicated boss encounter.
- Add accessibility options such as key remapping, reduced motion, high-contrast modes, and an assist mode.
- Add more hidden-platform puzzle variations and multi-stage Echo Shift routes.
- Expand automated coverage for Echo Shift timing, Flame Orb behaviour, and the Lava Realm progression path.
- Add cloud saves, leaderboards, or shareable completion records.
- Localise UI text and dialogue for a wider audience.
- Continue tuning performance and readability on low-end mobile devices.

---

## Credits and Acknowledgements

**Decodify — Echoes of the Lost Realms** was created for the **Decode December: Online Preliminary Hackathon**.

- **Game design, level design, and implementation:** Decodify submission team
- **Game engine:** [Phaser 3](https://phaser.io)
- **Language and tooling:** TypeScript, Vite, Vitest, Playwright, tsx, and Prettier
- **Visual direction:** Procedural game art and themed backgrounds generated in code, with optional demo PNG references in `public/assets/`
- **Documentation:** Additional design and extension notes are available in the `docs/` directory

Thank you to the Decode December organisers for the brief and to the open-source maintainers whose tools made this project possible.
