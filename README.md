# Paper Town — Spot the Difference

A hand-drawn spot-the-difference game with four charming scenes, each painted entirely with code on HTML5 Canvas. No images, no fonts, no network requests — pure vector art.

## The Game

**Paper Town** presents four scenes side-by-side, each with 7 subtle differences to find (28 total):

1. **Bakery Morning** — Shopfront with awning, bread shelves, bicycle, cat in window, hanging sign
2. **Train Platform** — Small train, clock tower, benches, suitcases, signal lamp, pigeons
3. **Lakeside Picnic** — Checkered blanket, basket, umbrella, rowboat, ducks, kite
4. **Bookshop Corner** — Tall bookshelves, rolling ladder, armchair, globe, teapot, sleeping dog

Every scene is drawn twice from the same painter code with a `variant` flag — the right panel differs in exactly 7 fair, visible ways (color changes, missing objects, added objects, pattern flips).

## Gameplay Features

- **Click to find differences** — Rings appear on BOTH panels, counter updates, pleasant chime plays
- **Strikes system** — Wrong clicks give a soft thud, brief X ripple; 3 strikes adds 30 seconds (never hard fail)
- **Hints (H key or button)** — Pulses a ring around an unfound difference, limited to 3 per scene
- **Magnifier (M key or button)** — Hold/toggle for a zoom lens following the mouse
- **Keyboard play** — Arrow keys move crosshair on left panel (mirrored on right), Enter/Space to guess
- **Scene tabs** — Switch scenes anytime, per-scene progress saved
- **Running timer** — Persists across scenes
- **Scene complete banner** — Shows when all 7 found, unlocks next scene
- **Win overlay** — Total time, strikes, hints used, with Play Again
- **Sound** — WebAudio oscillators only (chimes, thuds, fanfare), mute button
- **Offline-first** — No external resources, works completely offline

## Screenshots

| Scene | Preview |
|-------|---------|
| Bakery Morning (3 found) | ![](screenshots/1-bakery.jpg) |
| Train Platform (2 found + loupe) | ![](screenshots/2-platform.jpg) |
| Lakeside Picnic (5 found) | ![](screenshots/3-picnic.jpg) |
| Win Overlay | ![](screenshots/4-win.jpg) |

## How to Play

1. Open `game/index.html` in a browser, or run the dev server:
   ```bash
   node serve.ts
   # Then open http://localhost:8080
   ```
2. Click on differences in either panel — a ring marks the spot on both
3. Use **H** for hints (3 per scene), **M** for magnifier, **S** to mute
4. Arrow keys + Enter/Space for keyboard-only play
5. Find all 7 in a scene to unlock the next
6. Complete all 4 scenes to see your final stats

## Development

### Build for Submission
```bash
MAKEFUN_OUTPUT_DIR=out node main.ts
# Creates out/dossier.json and copies game/ + screenshots/
```

### Serve Locally
```bash
node serve.ts           # Default port 8080
node serve.ts --port 3000  # Custom port
```

### Shot URLs (for screenshots/testing)
```
?shot=scene1-3    # Bakery with 3 found
?shot=scene2-2    # Platform with 2 found + loupe
?shot=scene3-5    # Picnic with 5 found
?shot=win         # All scenes complete
```

## Deliverables

- `game/index.html` — Page shell, canvas, HUD
- `game/src/config.js` — Canvas size, panel geometry, colors, timing
- `game/src/scenes.js` — Four scene painters + 7 differences each
- `game/src/paint.js` — Shared drawing helpers
- `game/src/state.js` — Game state, found set, strikes, hints, timer
- `game/src/input.js` — Mouse, keyboard, magnifier, buttons
- `game/src/sound.js` — WebAudio oscillators, mute
- `game/src/shots.js` — ?shot= staging via game's own rules
- `game/src/main.js` — Boot, render loop, HUD, overlays
- `screenshots/` — 4 JPEG renders (1280×720, ≤256 KiB each)
- `main.ts` — Build script (copies to output, writes dossier.json)
- `serve.ts` — Static server for development
- `README.md` — This file
- `LICENSE` — MIT
- `.makefun/owner.json` — Bounty metadata

## Badges

[![make.fun badge](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/ker692975/makefun-spot-difference-2/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/ker692975/makefun-spot-difference-2/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

## License

MIT — see [LICENSE](LICENSE)