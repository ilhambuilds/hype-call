# Tests — HYPE CALL

Automated checks for the game, run in real headless Chromium
(Playwright). Every version is verified before it ships; the numbers in
`README.md` come from these scripts.

## How to run

Needs Node 18+ and Playwright Chromium:

```sh
# from the repo root
npm i -D playwright
npx playwright install chromium

node tests/probe-rev27.mjs        # release gate (66 checks)
node tests/probe-rev19.mjs        # regression (42 checks)
node tests/probe-rev21-menu-music.mjs  # menu track (38 checks)
node tests/probe-2-2.mjs          # first-time hint screen (7 checks)
node tests/probe-2-7.mjs          # service worker + end screen (13 checks)
node tests/gate-listen-rev27.mjs  # render all 10 songs, check volumes/lead
node tests/gate-balance-rev27.mjs # CPU-vs-CPU balance simulation (measure only)
node tests/gate-flash-rev27.mjs   # photosensitivity flash rate (measure only)
```

The scripts import Playwright from a local install first; if that fails
they fall back to the dev VM path
(`/home/hatch/workspace/cloud9-jetbrains/v900-work/node_modules/playwright`).
On another machine, install Playwright as above and the fallback is never
used.

All probes must print `0 FAIL` and `0 browser errors`. A probe that fails
on a timing-sensitive check (menu-track `currentTime`, FOXY line
duration, beat duration with a SPEED UP twist) is usually headless
audio-clock flakiness — re-run it once before treating it as real. The
checks that are timing-sensitive say so in their comments.

## What each script proves

| Script | Checks | Proves |
|---|---|---|
| `probe-rev27.mjs` | 66 | Release gate: syntax, all 25 themes map to valid song indices, EASY/NORMAL roll the current theme's group, HARD + sudden death play the original pattern, lead gain .12 in all 10 music functions, no stale rival-game name. |
| `probe-rev19.mjs` | 42 | Regression: end screen waits for FOXY's line, per-difficulty BPM (100/120/140, sudden death 160), rematch cycle [28,26,27]. |
| `probe-rev21-menu-music.mjs` | 38 | Menu track (~459 KB mono 32 kbps) plays on attract only after first-tap unlock, loops, stops in matches, resumes on attract, plays offline. |
| `probe-2-2.mjs` | 7 | Hint screen: shows before a new player's first match, tap skips into the match, `hc_hint_seen` saved, second match skips the hint. |
| `probe-2-7.mjs` | 13 | Service worker: `card.html` cached, served offline with a different query string (`ignoreSearch`), end-screen "NEEDS INTERNET ON YOUR PHONE" note visible in both layouts (screenshot-verified). |
| `gate-listen-rev27.mjs` | — | Renders all 10 songs offline (OfflineAudioContext): comparable volumes (RMS 0.0922–0.0945), lead clearly audible (lead/rhythm RMS 0.240), no audible clipping. |
| `gate-balance-rev27.mjs` | — | **Measure only.** Drives the real game code CPU-vs-CPU: 1,200 matches (400 per difficulty, 4,962 rounds). Reports which factor (CALL vs rhythm accuracy) decides matches. Never changes balance numbers. |
| `gate-flash-rev27.mjs` | — | **Measure only.** Frame-luminance sampling (~37 fps) over attract + a full match + win screen. Reports bright flashes per rolling 1-second window (target ≤3/sec; measured max 1). Never changes the game. |

## Older probes (already in this folder)

- `probe-rev20-sw.mjs` — documents the rev20 service-worker upgrade
  (old cache-first SW → new network-first SW, staged swap). It needs the
  staging file `/tmp/sw-old-rev19.js` and asserts the rev20 design
  (including "card.html is not cached"). That assertion is **superseded**
  by rev28: `card.html` IS cached now — see `probe-2-7.mjs` for the
  current service-worker behaviour. Do not "fix" the rev20 probe to pass
  against rev28; it is a historical record of the rev20 upgrade.
- `probe-rev22-ingame-music.mjs` — documents the rev22 recorded-track
  music (deleted in rev24). Historical record only.
- `run-tests.html` / `run-tests.mjs` / `verify.mjs` — the older logic
  suite (41 cases, RPS / timing windows / hype / sudden death / KOTH /
  first-to-3). See `TESTING.md` for the case list.

## Notes for future test authors

- The game's top-level `let`/`const` globals are NOT `window`
  properties. Read and call them through the frame's own `eval` (see
  `ev()` in `run-tests.html`).
- The splash screen is visual-only since v9.3.0 (rev14): the first tap
  unlocks audio and moves on. Wait ~1 s after the attract screen appears
  before sending keys, so the first keypress lands cleanly.
- `endCall()` moves the game to the `reveal` state — reload the game
  frame before any suite that drives the game from the attract screen.
- The game requests `/favicon.ico` (404, harmless — the game ships no
  favicon). The test runner answers it with 204 to keep the console clean.
- Timing windows are inclusive (`bd <= pw` / `bd <= gw` in `press()`):
  +45 ms is PERFECT, +46 ms is GOOD; +90 ms is GOOD, +91 ms is MISS.
  With the call edge: +60 ms PERFECT, +61 ms GOOD, +120 ms GOOD,
  +121 ms MISS.
