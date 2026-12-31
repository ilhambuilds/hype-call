> **Archive.** This is the long record, kept as it was written. "Current" and "live" in it mean the date of that entry.
> Short version: [tests/README](../../tests/README.md).

# Tests — HYPE CALL

Automated checks for the game, run in real headless Chromium
(Playwright). Current live build: **v9.4.18 rev201** (26 December 2026) with the
redesigned 6-tier coach card and service-worker cache **rev201**;
rev201 verification is recorded in `docs/TESTING.md`. The rev190
harnesses (celah, hard-portrait, operator-panel, end-title-foxy,
chiptune, pure-sudden) were recorded in `docs/TESTING.md` for the
rev190 build and are archive history now, as is rev189g. The
rev142/rev143 checks below are the historical record.

## Current checks (rev201, live)

One command:

```sh
npm install && npx playwright install chromium
npm test          # all 6 current suites, prints "N passed, M failed, T s"
npm run test:quick  # 5 suites: console-clean + playtest-log + koth-end + particles-removed + fox-burst
npm run serve     # local static server on 127.0.0.1:8765
```

Suites: `console-clean.mjs` (rev191, zero console errors on a public
host, local booth probe preserved), `playtest-log.mjs` (rev193,
anonymous log: 3 simulated matches -> 3 CSV rows, no names, CSV
escaping, stats math, 1000-row cap, log survives reload, operator
stats), `koth-end-rev194.mjs` (rev194: defending-champion FOXY dubbing,
winner row on end leaderboard, FOXY on end screens, reduce-motion
background cache), `particles-removed-rev195.mjs` (rev195: splash/UI/
ambient/confetti particles stay zero even in FULL; lamp objects,
stage beams, crowd and held lightsticks remain),
`fox-burst-single-voice-rev196.mjs` (rev196: hype-burst FOXY line
interrupts on the single voice channel, repeat bursts skipped,
queued burst duplicates dropped, no separate burst Audio),
`audit-overlap.mjs` (rev192 Booth Clean +
rev194 KOTH-live phones; **1438 checks, 0 failures** on the rev197 basis).
Rev201 evidence: rev201 package suite 6 passed with 1,426 layout checks, CSV
probe 10/10 ([evidence/csvfix2-probe.mjs](../../tests/evidence/csvfix2-probe.mjs)), extra
rev201 checks 35/35 ([evidence/supplement.mjs](../../tests/evidence/supplement.mjs)),
event-default probe 20/20 ([evidence/event-probe.mjs](../../tests/evidence/event-probe.mjs)), card QR
decode 12/12 (headless, see `docs/TESTING.md`). Older figures keep
their basis: `npm run test:quick` 5 passed on rev198 (21 December
2026); overlap audit 1438/0 on rev197. The CI workflow
(`.github/workflows/test.yml`) is added with rev201 and runs
`npm test` on push; CI is green ([run 51923733944](https://github.com/ilhambuilds/hype-call/actions/runs/51923733944), commit `f37f9fe`). Historical rev142/rev143 and
archive probes below assert old build metas and are not part of
`npm test`.

`audit-overlap.mjs` checks booth attract at 1280x720, 1366x768,
1920x1080, 390x844 and 844x390, KOTH-live attract, the longest FOXY
bubble against the JetBrains flag, and the forced twist-wheel intro
(wild SLOW MO + GOLDEN twist): no important element pair may overlap
by more than 2 px and no text may be clipped. On the rev191 basis it
failed with 16 failures; on rev192 it passed 680 checks, and with
the rev194 KOTH-phone cases added it now passes 1438 checks on
rev197. Screenshots:
`docs/screenshots/booth-clean-before-*.png` /
`booth-clean-after-*.png`. `console-clean.mjs` simulates a public
host as `public.test`; if your environment sets an HTTP proxy, add
`public.test` to `NO_PROXY` first.

## Current rev142/rev143 checks

Needs Node 18+ and Playwright Chromium:

```sh
# from the repo root
npm i -D playwright
npx playwright install chromium

node tests/verify-fox-call-streak.mjs
node tests/verify-rev142-call-preview.mjs
node tests/verify-rev142-dpad-cross.mjs
node tests/verify-rev143-booth.mjs
node tests/verify-rev143-operator-controls.mjs
node tests/sim-booth-rev143.mjs
```

These scripts import Playwright normally
(`import { chromium } from 'playwright'`), resolve `index.html` from the
repo root, and write screenshots under `tests/shots/` (the booth
simulation uses `tests/shots/sim-booth-rev143/`). They must print
`ALL PASS` and exit 0.

| Script | Proves |
|---|---|
| `verify-fox-call-streak.mjs` | Solo CPU loses CALL twice -> `foxCallL=2` and FOXY's visible "Two calls lost in a row" bubble/log; CALL win and draw reset rules; two-player mode does not change the streak; 0 JS/page errors. Screenshot: `tests/shots/fox-call-streak.png`. |
| `verify-rev142-call-preview.mjs` | Phone Arrow, phone Classic and desktop Arrow at HARD: dimmed GET READY preview during CALL, beat input inactive until BEAT, reveal layout, simultaneous multi-touch in BEAT. |
| `verify-rev142-dpad-cross.mjs` | Phone Arrow CALL preview and BEAT pads form the same d-pad cross for both coaches, BEAT pads 57x48 px, desktop pads remain in a row, multi-touch registers. |
| `verify-rev143-booth.mjs` | Booth visitor Settings locked `OPERATOR ONLY`, idle Settings/pause/operator return to attract with data intact, WakeLock re-acquire with a mocked WakeLock API, standard mode unlocked, phone booth claim/end QR. |
| `verify-rev143-operator-controls.mjs` | Operator MODE/BEAT STYLE/THEME on desktop and phone, 26 themes, visitor Settings remain locked, controls disabled mid-match and re-enabled after force-end, no phone horizontal overflow. |
| `sim-booth-rev143.mjs` | 32 simulated booth visitors, 18/18 checks: Quick Duel claims/skip/abandoned claim, NEXT DUEL cap, abandoned Settings/pause, full 8-person KOTH queue, champion matches and abandoned KOTH pause-idle. Match outcomes are forced with `endMatch()` after real starts; idle timeout is the 5-second minimum. |

## Historical rev27/rev28 gates

The scripts below are kept as the historical record for the rev27/rev28
era. They are not the current rev143 release gate.

```sh
node tests/archive/probe-rev27.mjs        # historical release gate (66 checks)
node tests/archive/probe-rev19.mjs        # historical regression (42 checks)
node tests/archive/probe-rev21-menu-music.mjs  # menu track (38 checks)
node tests/archive/probe-2-2.mjs          # first-time hint screen (7 checks)
node tests/archive/probe-2-7.mjs          # service worker + end screen (13 checks)
node tests/archive/gate-listen-rev27.mjs  # render all 10 songs, check volumes/lead
node tests/archive/gate-balance-rev27.mjs # CPU-vs-CPU balance simulation (measure only)
node tests/archive/gate-flash-rev27.mjs   # photosensitivity flash rate (measure only)
```

Historical probes must print `0 FAIL` and `0 browser errors` when run in
their intended historical context. A probe that fails on a
timing-sensitive check (menu-track `currentTime`, FOXY line duration,
beat duration with a SPEED UP twist) is usually headless audio-clock
flakiness — re-run it once before treating it as real. The checks that
are timing-sensitive say so in their comments.

## What each historical script proves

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
  first-to-3). See `docs/TESTING.md` for the case list.

## Notes for future test authors

- The game's top-level `let`/`const` globals are NOT `window`
  properties. Current scripts read and call them directly inside
  `page.evaluate()`; the older logic suite uses the frame's own `eval`
  (see `ev()` in `run-tests.html`).
- The splash screen is visual-only since v9.3.0 (rev14): the first tap
  unlocks audio and moves on. Wait ~1 s after the attract screen appears
  before sending keys, so the first keypress lands cleanly.
- `endCall()` moves the game to the `reveal` state. Suites that drive
  the game from attract should reload or explicitly reset state between
  scenarios; the FOXY streak script isolates `endCall()` outcomes in one
  page and checks the bubble/log directly.
- The game requests `/favicon.ico` (404, harmless — the game ships no
  favicon). The test runner answers it with 204 to keep the console clean.
- Timing windows are inclusive (`bd <= pw` / `bd <= gw` in `press()`):
  +45 ms is PERFECT, +46 ms is GOOD; +90 ms is GOOD, +91 ms is MISS.
  With the call edge: +60 ms PERFECT, +61 ms GOOD, +120 ms GOOD,
  +121 ms MISS.
