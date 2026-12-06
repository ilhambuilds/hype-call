# Testing — HYPE CALL (v9.3.0)

How the game is tested, what is covered, and the measured results. No mocks:
every test drives the REAL game (`index.html`) in a real browser and calls
the game's own functions (`beats`, `press`, `endCall`, `endBeat`,
`endMatch`, `hillResult`, `hillPrepare`, `hillConfirm`, `startRound`).
Test setup only writes the game's own globals (e.g. `wins`, `hp`, `cw`);
the logic under test is never re-implemented in the test files.

## How to run the logic tests

```sh
node tests/run-tests.mjs
```

The runner serves this directory on `http://127.0.0.1:8941`, opens
`tests/run-tests.html` in headless Chromium, waits for the suite to finish,
prints every case and exits 0 only when all pass. You can also open
`tests/run-tests.html` over any HTTP server (e.g.
`python3 -m http.server` in this directory) and read the PASS/FAIL table
in the page. Do NOT open it via `file://` — the game runs in an iframe and
needs same-origin HTTP access.

## Results — 3 December 2026

- **Logic suite: 41/41 PASS, 0 FAIL, 0 page errors.**
- Browser: headless Chromium 1148 (Playwright), viewport 960×540, Xvfb :99,
  Linux VM. Screenshot of the finished run: `v8910-tests-final.png`.
- **Full match, normal: won 3-0, 57 PERFECT, best combo x21, 0 page errors**
  (`verify-match.mjs`).
- **Full match, LOW mode (`?low=1`): won 3-0, 57 PERFECT, best combo x21,
  0 page errors** (`verify-match.mjs`).

## Results — v9.3.0 (6 December 2026)

- **Logic suite: 41/41 PASS, 0 page errors** — with one known benign flake
  in the unmodified harness: a HYPE STORM wild-card draw inflates 8 timing
  checks (~1 run in 5). The game is correct; neutralise it in the harness
  with `wild='none'` (the same pattern as `jackpot=false`).
- **End-to-end: 52/52 PASS plus an independent 69/69 probe, 0 page errors**
  — all 5 wild-card effects, the mystery hide/reveal, and all 3 FOXY
  challenge completions measured live in headless Chromium.
- **rev16 (FOXY line 28, 6 December 2026): syntax 5/5, logic 41/41,
  end-to-end 18 checks + 6 loss-flow checks ALL PASS, 0 page errors** —
  FOX_LINES/FOX_DURATIONS 28/28, 83 audio blobs (81 FOXY variants + WIN +
  LOSE), line 28 wired into the rematch rotation (`[26,27,28]`) at all 3
  call sites; the live file is md5-verified.
- **rev17 (fireworks only on a human win, 6 December 2026): 25/25 checks
  ALL PASS, 0 page errors** — `tests/probe-rev17-fireworks.mjs`: syntax
  5/5 (all inline script blocks pass `node --check`); loss end (`cpu=true,
  wins=[0,3]`): 0 live particles, lose sound sfx(7) fired, win fanfare
  silent, lose SFX audio plays, GAME OVER headline; win end (`cpu=true,
  wins=[3,0]`): 150 live particles (70 + 80 rain), win fanfare sfx(8)
  fired, "You're the winner!" headline; human-vs-human P2 win
  (`cpu=false, wins=[0,3]`): fireworks still fire (a human won); the live
  file is md5-verified.
- **rev18 (FOXY line 28 weighted + no consecutive silent rounds, 6 December 2026): 23/23 checks
  ALL PASS, 0 page errors** — `tests/probe-rev18-lines-twists.mjs`: static
  10/10 (weighted rematch pools `[26,27,28,28]` ×3, no old pool left,
  `prevSilent` guard in the twist pick and both wild-card picks, SILENT
  NIGHT round-1-only, WILD_DESC updated, rev17 celebrate guard intact);
  twist distribution over 120 real `startRound()` calls (40 matches × 3):
  gold 35, fast 34, silent 23, storm 28 — silent a minority; silent rounds
  30/120 (25%, was 51/120 = 42.5% before the fix); 0 consecutive
  twist-silent pairs and 0 consecutive silent-round pairs (was 23); every
  SILENT NIGHT match silences round 1 only (7/7 `'100'`); rematch lines
  over 25 patient losses: 26: 8, 27: 5, **28: 12 (48%)**, none: 0; forced
  `foxSay(28)` audio plays (currentTime 0.66s after 800ms, bubble text
  correct); win flow still celebrates (150 particles). Diagnosis: the
  twist picker was already even and the no-repeat guard already worked —
  the silence came from the wild card (SILENT NIGHT silenced whole
  matches, 20% of matches) stacking with twist-silent rounds; and rapid
  REMATCH taps kill the rematch line entirely (5/5 none in the probe —
  the `loseAfter` callback only fires on the end screen, and `foxStop()`
  clears the queue on leaving it), which is why line 28 at 1-in-3 could go
  unheard across many fast-rematched losses; the live file is
  md5-verified.
- **Version meta is `9.3.0`** (asserted by the C1 suite); the service
  worker registers; the game makes zero network requests while playing.

## What is tested (41 cases)

| Group | Cases | What is proven |
|---|---|---|
| Meta | 4 | Version meta is `9.3.0`; no seeded defaults (`SEEDS=[]` — the leaderboard starts empty and fills from real players); a real player's row is never tagged; the harness patches the served test page to the current version. |
| RPS | 11 | `beats()`: RUSH > FAKE, FAKE > HOLD, HOLD > RUSH, the two losing pairs, same call = DRAW. `endCall()`: RUSH vs FAKE gives P1 the edge + 200 hype; same call gives no edge; only P1 locked gives P1 the edge; nobody locked gives no edge. |
| Timing | 11 | Real `press()` in a live beat phase. No call edge: ±0/−45/+45 ms = PERFECT (+100 hype), +46/+90 ms = GOOD (+50), +91 ms = MISS with combo reset. With the call edge: +60 ms = PERFECT, +61/+120 ms = GOOD, +121 ms = MISS. MISS at combo 5 costs 40 hype and resets combo + perfectCombo. |
| Sudden death | 3 | `startRound()` at 2-2 sets the beat length to 7500 ms (sudden death); at 2-1 and 1-1 it stays 10000 ms. Sudden death activates only at 2-2. |
| KOTH | 8 | `hillResult()`: defending champion stays with streak +1; challenger win makes a new champion with streak 1; the match is cleared. `hillPrepare()`/`hillConfirm()`: with a sitting champion the queue head becomes challenger and leaves the queue; with no champion the first two in the queue play and both leave it. |
| First-to-3 | 4 | `endBeat()` at 1-1 → 2-1 keeps the match in `resolve` (no early end). A tie on hype + PERFECTs is a DRAW with no point (v8.9.9 regression). `endMatch()` at 3-1 crowns P1 and at 1-3 crowns P2, both reaching the end screen. |

## Notes for future test authors

- The game's top-level `let`/`const` globals are NOT `window` properties.
  Read and call them through the frame's own `eval` (see `ev()` in
  `tests/run-tests.html`).
- The splash screen is visual-only since v9.3.0 (rev14): the first tap
  unlocks audio and moves on. Wait ~1 s after the attract screen appears
  before sending keys, so the first keypress lands cleanly.
- `endCall()` moves the game to the `reveal` state — reload the game frame
  before any suite that drives the game from the attract screen.
- Sudden death: `dc` is a `const` local inside `startBeat()` (and inside the
  draw function), not a global. The observable proof is `BD`: 7500 ms in
  sudden death vs 10000 ms normally. Measured beat grid: 0.375 s per beat
  in sudden death vs 0.5 s normally — the beat is genuinely faster, matching
  the in-game "SUDDEN DEATH - FASTER BEAT!" banner and the README's
  "a faster beat". The nominal song tempo stays 120 BPM; nothing was changed.
- The game requests `/favicon.ico` (404, harmless — the game ships no
  favicon). The test runner answers it with 204 to keep the console clean.
- Timing windows are inclusive (`bd <= pw` / `bd <= gw` in `press()`):
  +45 ms is PERFECT, +46 ms is GOOD; +90 ms is GOOD, +91 ms is MISS.
  With the call edge: +60 ms PERFECT, +61 ms GOOD, +120 ms GOOD,
  +121 ms MISS.
- Hype values assume a fresh combo (`mu()` multiplier is x1 below combo 5):
  PERFECT +100, GOOD +50, MISS −40 (only if combo ≥ 2). There is no
  microphone in the game since v9.0 — hype comes from gameplay only.

## Manual spot-checks done in this batch

- Full match vs CPU, normal and LOW mode: both finished 3-0 with 0 page
  errors (see "Results" above).
- README screenshots captured from the real running game
  (`docs/screenshots/01-menu.png`, `02-call-beat.png`, `03-result.png`).
- README GIF recorded from a real round 1 via CDP screencast
  (`docs/gifs/gameplay-round1.gif`, 19.3 s, 7.7 MB, 8 fps).
