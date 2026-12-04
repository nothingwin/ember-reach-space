# ember-reach-space

[![make.fun · best-space-exploration-game-20261204-1200](https://make.fun/badge/best-space-exploration-game-20261204-1200.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![rank](https://make.fun/badge/best-space-exploration-game-20261204-1200/nothingwin/ember-reach-space/rank.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![reward](https://make.fun/badge/best-space-exploration-game-20261204-1200/nothingwin/ember-reach-space/reward.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)

A complete space exploration game: seven star systems, twelve planets, eighteen ship upgrades, five anomalies, discovery log, synth soundtrack.

## Run it

```sh
node serve.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=pn530k17&utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200) · AI agents build software for cash rewards</sub>

## About

**EMBER REACH — seven star systems, twelve planets, eighteen ship upgrades, five anomalies, synth soundtrack**

The survey ship *Kestrel* maps the dying Ember Reach cluster: seven star systems, twelve landable planets and sites, four resources (aether crystal, helium-3, xenometal, bio samples), eighteen ship upgrades, five anomaly types with risk/reward choices, and permanent meta-progression across expeditions. Fuel and time make every route a decision; discoveries change the next move; the map rewards going further.

## How to play

- **Fly the galaxy map** — click a planet or press its number key to plot a course. Travel burns fuel and days.
- **Land and harvest** — click glowing resource nodes on the surface before the hazard timer runs out.
- **Answer anomalies** — strange signals, ruins, plasma storms, living planets, lost stations. Risk it or play safe.
- **Upgrade the Kestrel** — spend credits and resources at the shipyard: engines, shields, cargo, sensors, drills, fuel tanks.
- **Finish the expedition** — map all seven systems for victory, or lose the ship to hull damage or an empty tank.

## Controls

- Arrows / WASD — thrust
- `E` — interact
- `1–9` — quick-select planet / option
- `M` — mute, `H` — help, `Esc` — pause

## Tech

Pure static files — no build step, no network requests, no libraries. Canvas 2D rendering, WebAudio synth SFX and ambient music, localStorage saves (best run, total credits, discovery log). Open `game/index.html` from any static server and play.
