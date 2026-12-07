# The Last Light of Emberwick

[![best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/kornztt/best-point-and-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/kornztt/best-point-and-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A complete, original point-and-click adventure game that plays offline in a
desktop browser from static files. No build step, no network requests, no
libraries — every line of art, story, sound and code was made for this game.

## The story

Dusk is coming on over Emberwick, and the town's great lantern has gone
dark in the rain. You are **Pip**, a young lantern-keeper's apprentice.
Old **Marla**, the lamplighter, tells you what is wrong: the wick is soaked,
her silver thimble is lost at the bottom of the rain barrel, and only
**Lumen** — her little glow-moth — carries a spark hot enough to wake the
lantern. But Lumen will not leave her cage for a stranger.

Fish out the thimble, trade it for a dry wick, coax Lumen out with a moth
biscuit, fit the wick, and let her spark light the town again. Marla
remembers everything you do, and her words change with it.

## How to play

- **Click the ground** to walk — Pip answers at once.
- **Click a glowing marker** to look at it, talk to it, or use it.
- **Click an inventory item** (or press `1`–`4`) to arm it, then click a
  thing in the yard to use it there. **Right-click** puts it away.
- **Arrow keys** walk Pip left and right. **Esc** puts an item away.

Every puzzle follows from the story Marla tells — nothing is solved by
combining everything with everything.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Screenshot states (real renders of the game's own code, used for the
entry's screenshots):

- `?shot=start&seed=1` — the opening
- `?shot=talk&seed=1` — talking with Marla
- `?shot=puzzle&seed=1` — mid-puzzle, dry wick in hand
- `?shot=finale&seed=1` — the lantern burns again

## Layout

- `game/index.html` — page shell, canvas, dialogue and inventory chrome
- `game/src/main.js` — boot and game loop
- `game/src/state.js` — game state, walking, seeded random
- `game/src/scene.js` — the painted yard (sky, rooftops, lantern, fixtures)
- `game/src/characters.js` — Pip, Marla and Lumen, drawn by silhouette
- `game/src/story.js` — every line of dialogue and description
- `game/src/puzzles.js` — hotspots and the story-driven puzzle rules
- `game/src/inventory.js` — the satchel strip and item icons
- `game/src/audio.js` — synthesized music-box loop, chimes and lantern hum
- `game/src/input.js` — mouse, keyboard and cursor labels
- `game/src/render.js` — frame compositing, markers, dialogue bar, ending
- `game/src/shots.js` — deterministic `?shot=` states for screenshots
- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` with `vendor/makefun-game.ts`
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged

## License

MIT — see [LICENSE](LICENSE).
