# Twin Postcards — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/huahhhas/best-spot-the-difference-game-20261216-0400-r2/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/huahhhas/best-spot-the-difference-game-20261216-0400-r2/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Eight original postcards, each with a twin that hides **10–12 changes** —
88 differences in all. Every scene is drawn in code on canvas: no images,
no libraries, no network, instant load, plays offline from any static host.

## How to play

- Pick a postcard: Harbor at Dawn, Alpine Village, Coral Reef, Neon Night
  Market, Autumn Farm at Dusk, Rainy City Corner, Desert Oasis, Moon Base.
- **Click a difference in either picture.** Found spots get a teal ring and
  a check badge on both postcards; the big red counter shows how many remain,
  and each find names what changed ("The harbour cat turned grey ✓").
- Wrong clicks cost **5 seconds**. Chain finds for a **streak bonus**
  (+25 per link). Three golden-ring **hints** per postcard (−50 points),
  a 2.1× **magnifier** lens, pause, and three difficulties
  (Relaxed / Classic / Expert double-score).
- Finish for up to **3 stars**, unlock the next postcard, and grow your
  campaign score. Progress is saved locally.

Keyboard: arrows move the ring, Enter marks, Tab switches picture,
H hint, Z magnifier, P pause, M mute, R restart, Esc levels. Touch works too.

## Run it

```sh
node serve.ts        # http://localhost:8080
```

Or serve `game/` with any static HTTP server and open `game/index.html`.

## Layout

- `game/index.html` + `game/src/style.css` — page shell and HUD
- `game/src/main.js` — game engine: state, markers, hints, magnifier, input
- `game/src/levels.js` — the campaign: 8 postcards, 88 named differences
- `game/src/scenes.js` / `scenes2.js` — the procedural postcard art
- `game/src/paint.js` — shared canvas drawing helpers
- `game/src/audio.js` — synthesized sound effects (no audio files)
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to `/output`
  and writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — real renders of the game (`?shot=cover|market|moon|menu`)

MIT licensed.
