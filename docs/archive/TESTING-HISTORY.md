> **Archive.** This is the long record, kept as it was written. "Current" and "live" in it mean the date of that entry.
> Short version: [TESTING](../TESTING.md).

# Testing

Current build and test evidence. Video links live only in [README](../../README.md); build history and hashes live only in [CHANGELOG](../../CHANGELOG.md).

## Current verification — rev201 live (26 December 2026)

Current live build: **v9.4.18 rev201** (version meta `9.4.18-rev201`,
service-worker cache rev201-sw2, 6-tier coach card redesigned). All evidence
below is headless unless stated, labelled by revision basis; headless
passes are not a physical booth, gamepad, QR-camera or two-phone claim.

- Rev201 package suite: 6 suites passed, 0 failed, 1,426 layout
  checks (25 December 2026).
- Offline booth claim (27 December 2026): `tests/offline-slow-network.mjs`
  loads booth mode once online, then reloads with the browser offline and
  again while the local server stalls HTML for 12 seconds. The saved copy
  must reopen booth attract in both cases (stalled reload under 6 seconds,
  service-worker timeout 2.5 seconds). First visit still needs internet;
  a visitor phone scanning the QR still needs internet for its first load. Balance is simulation only: CALL winner
  about 70-75% of rounds after the rebalance, previously about 94%.
- CSV/leaderboard fix: probe 10/10, older CSV probe 5/5, extra rev201 checks
  35/35, particles test passed. A mutation check on a throwaway copy
  (PL1 renamed to PLX) failed exactly the 2 PL1 checks (mutant 8/10,
  exit 1) while the original passed 10/10, proving the probe catches
  the bug. The original file was not changed by the mutation check.
- Booth event default: probe 20/20 (blank/spaces become
  Cloud9xJetbrains in operator, CSV, filename, board and QR;
  custom names respected, storage not overwritten). CSV 10/10 and
  extra rev201 checks 35/35 re-passed on that basis.
- FOXY "hear that roar" removal: probe passed, line text empty, guarded
  in `foxSay`, other round-win lines still work, zero page errors.
- Pre-push audit: 53 screenshots across portrait, landscape, booth
  attract, More, leaderboard, How To Play, Twist Wheel, CALL, REVEAL,
  ready, BEAT (Classic/Arrow/Circle), demo, Card Dex and Game Over,
  zero page errors. Flicker check over 90 animation frames per viewport
  found no HUD/ROUND flicker. Theme-lock attempts during wheel, CALL,
  REVEAL, ready, BEAT, resolve, end and sudden death were all rejected
  in booth and standard mode. Known visual notes: portrait Game Over
  flags are covered by the end panel, and booth attract FOXY touches
  the JetBrains flag edge while the flag stays whole and readable.
- 6-tier coach card: 6 tiers portrait 390 and landscape 1280x720,
  front and back, zero page errors, overflow 0, still posed mascot
  crowd, FOXY beside the title, big photo frame, BOOTH EDITION beside
  the JetBrains logo, QR decode 12/12. Print checks: A4 exactly
  2 pages with stats/footer inside the card; ISO A6 fits with stats
  not cut off. Real-camera QR scan and printing from a real Android
  phone are not verified yet.
- Arena poster: Game Over probe portrait and landscape confirms no
  crowd inside the poster, trophy/name/stats intact, zero page errors,
  QR payload decodes with the Cloud9xJetbrains name.
- WebStorm: licence active for Ilham Only (valid to 31 January 2027),
  CSV tests run in the WebStorm terminal (10/10), and a breakpoint
  session stopped in [`tests/evidence/debug-probe.mjs`](../../tests/evidence/debug-probe.mjs) with Variables inspected
  (rows=Array(3), totalWins=6, event="BOOTH",
  leaderboard="PL1:5,AAA:1,ZZZ:0"), then step-over and resume exited 0.
  Patches were script-applied while WebStorm was open; manual editor
  typing is not claimed.
- CI: GitHub Actions is green. [Run 51923733944](https://github.com/ilhambuilds/hype-call/actions/runs/51923733944) passed
  `npm test` (6 suites) on commit `f37f9fe` (26 December 2026).
- Still unproven: real-person duel, physical gamepad, QR camera scan,
  two phones, physical second monitor/board sync, physical booth soak.
  Soak evidence remains the rev198-basis headless sessions recorded
  below, not a rev201 soak.

Everything below is the previous record (rev199 and earlier), kept as
history. Statements like "current live build rev199" were true on their
dates; the current live build is rev201 above.

---

## Previous verification — rev199 (23 December 2026, superseded by rev201 above)

Current live build: **v9.4.16 rev199** (version meta
`9.4.16-rev199`, index md5 `e40e98420d6b5635bd6d3106a8579ac9`,
service-worker cache rev199, coach card rev140 unchanged), live
23 December 2026. Rev199 shrinks the booth challenge panel in
landscape and portrait, moves FOXY's bubble below FOXY in portrait,
removes duplicate yellow CALL labels, and puts SONG/TWIST ready
text and the HYPE BURST label on dark backgrounds below the white
text; gameplay, BPM and scoring unchanged. Verified headless
1280x720 and 360x720 booth attract, zero page/console errors,
match starts to the twist wheel. Soak evidence on the rev198 basis
23 December 2026: four continuous booth sessions of 20.01, 87.81,
119.9 and 117.69 minutes (345.41 minutes total, longest single
session 119.9 minutes), 310 matches completed, zero page errors,
zero console errors, no game crash; each session ended by the
test VM restarting, not by the game. JS heap stayed roughly
16–19 MB. Rev198 added big white Circle Drop key letters
(P1 A S D F, P2 H J K L) inside falling notes, target rings, the
GET READY preview and the bottom pads (always shown, even after a
pad click); verified by deterministic 1280x720 screenshots, zero
page errors. The rev191–rev197 chain (console-clean, Booth
Clean, anonymous playtest log, `npm test`, KOTH phone/leaderboard/
FOXY fixes, weak-phone performance, decorative-particle removal,
single-channel FOXY hype-burst voice, visible Cloud9 center
emblem) is recorded revision by revision in
[CHANGELOG.md](../../CHANGELOG.md).

Verified on rev198: `npm run test:quick` = **5 passed, 0 failed**
(21 December 2026; console-clean, playtest-log, koth-end,
particles-removed, fox-burst-single-voice). The `audit-overlap`
**1438 checks passed, 0 failures** run was on the rev197 basis
(20 December 2026) across 1280x720,
1366x768, 1920x1080, 390x844 and 844x390 booth attract, KOTH-live
attract, the longest FOXY bubble and the forced twist-wheel
intro. Full `npm test` runs those 6 suites together. The CI
workflow file (`.github/workflows/test.yml`) has not reached
GitHub main yet (push token has no `workflow` scope), so GitHub
Actions has not run it; local runs are the evidence, not CI.

Human playtest proof: Ilham personally playtested HYPE CALL on his
Infinix phone and at a PC cafe, and reported
on 22 December 2026 that both felt safe and smooth enough in his own
hands. No FPS figure or session duration is claimed from that report.

Historical note: on the rev191 basis the overlap audit failed
with 16 failures; on rev192 it passed 680 checks, before the
rev194 KOTH-phone cases grew it to 1438. Booth monitor, real
people, physical gamepad, real QR camera scan, two-phone hotspot
remain unproven; the soak above is headless VM evidence, not a
physical booth, and playtesting so far is solo.

Everything below this section is the historical record as written
at the time (rev190 and earlier, including the merged verification
record). Statements like "current live build rev190" were true on
their dates and are kept as history; the current live build is
rev199 above.

# Testing — HYPE CALL (archive: game rev190 + coach card rev140, superseded by rev198 above)

> **Update 19 December 2026 — rev190 live — docs, videos and Devpost synced:** game
> **v9.4.7 rev190** (pushed index md5
> `8f84e1e9de5c1bacf4d93713dcc03909`, version meta
> `9.4.7-rev190`, 4,759,137 bytes; commit `2e6e85c0`) + coach card rev140
> unchanged. This rev190 is the 18 December chain built on rev189g
> (celah/audit fixes, HARD portrait note spacing, operator-panel scroll
> and comment-leak fixes, FOXY point-wave-point loop and GAME OVER title
> on CPU loss, and pure sudden-death chiptune rhythm for the 10 EASY /
> NORMAL songs at unchanged 100 / 120 BPM) — it is **not** the abandoned
> 17 December rev190 FOXY-speaking preview. The public live build is
> now rev190; these docs, the rev190 screenshots, the public HD
> rev190 trailer / AI Workflow videos and the Devpost page are synced.
> The service-worker cache is rev190.
> Live-site verification:
> game and sw.js checked 19 December 2026. Honest
> limits: headless/solo playtest only; physical Infinix lag, real QR
> camera scan, two-phone hotspot, booth monitor and physical gamepad
> still unproven. The public HD rev190 trailer / AI Workflow Story
> links below are the current cuts; the older rev189g cuts are unlisted.
> Trailer: https://youtu.be/fT1UCJBCwIM — Workflow: https://youtu.be/mPN0CvgLuqQ.
>

> **Archive — Update 18 December 2026 — rev189g (superseded by rev190):** game **v9.4.4 rev189g** (index md5 `89046c223f397bd4575c0ab78889a70c`, version meta `9.4.4-rev189g`, service-worker cache rev189g) + coach card rev140 unchanged. Basis: Ilham's rev188 polished through rev189b–rev189f with the AI bot inside Bash.tv (doodle crowd, splash FOXY, glowing/smooth notes), then rev189g inspection/fixes with Muse outside Bash.tv (FOXY sad → point → motivating wave pose locked on CPU loss, portrait arena-poster/QR layout, landscape tutorial placement). Gameplay/BPM/scoring/storage unchanged from rev189f. Verified headless: fresh FOXY-lock harness 24 assertions pass, 0 page errors. Honest limits: headless/solo playtest only; physical Infinix lag, real QR camera scan, two-phone hotspot, booth monitor and physical gamepad still unproven. At that time screenshots/video links still showed rev185/rev186; they have since been replaced by the rev190 set above.

> Current live build: game **v9.4.7 rev190** (index md5
> `8f84e1e9de5c1bacf4d93713dcc03909`, version meta `9.4.7-rev190`,
> service-worker cache rev190) + coach card **rev140** unchanged
> (19 December 2026). Rev190 verification is directly below; rev189g is archive history above;
> rev144–rev186 follows as the previous live record and rev142/rev143 as
> the previous live record. Booth soak + gamepad verification from
> rev140/rev141 are at the end of this file as history. Sections dated
> 3–7 December 2026 are the historical record of the v9.3.0 / rev14–rev29
> era and are kept as-is. Gamepad checks throughout are mocked pads —
> the gamepad logic is tested, a physical stick has never been tested.

How the game is tested, what is covered, and the measured results. Every
test drives the REAL game (`index.html`) in a real browser and calls the
game's own functions (`endCall`, `foxSmartRound`, `endMatch`, and the
booth/operator paths). Browser APIs are mocked only where stated (for
example WakeLock and gamepads); game logic is not re-implemented in the
test files. Test setup may write the game's own globals to isolate a
branch, and accelerated booth simulations state exactly what was forced.

## Verification at the time — rev190 (18–19 December 2026, archive)

Preview file: `hype-call-rev190-final.html`, meta
`9.4.7-rev190-final-preview`, md5 `74e795dc2876dedc67d5f0457c07f646`.
Each harness drives the real preview file in headless Chromium
(Playwright); counts are exactly what the run printed.

- **celah harness:** booth colorblind toggle not persisted
  (`stored: null`, `BOOTH: true`), KOTH champion retired at
  max-defenses 3 (`retired: true`), operator panel focus lands on
  `opsClose`, 0 page errors. Operator live-view measurement in this
  headless run: interval 83 ms but encode average 2078 ms and only
  1 `op-live` post in 3 s — that is **not** proof of a smooth booth
  operator view; it stays an open booth-hardware check.
- **operator-panel harness: ALL PASS, 0 page errors** (4/4 checks:
  panel opens at scrollTop 0, no comment/`rev187` text leak, GAMEPAD
  TESTER title fully visible in 360x800 portrait, force-end area
  clean).
- **end-title/FOXY harness: ALL PASS, 0 page errors** (quick-duel
  champ correct for both coaches, CPU-loss FOXY lock, point-wave-point
  loop with no sad frame, reduce-motion static wave).
- **chiptune harness: PASS, 0 page errors** — EASY songs at 100 BPM
  and NORMAL at 120 BPM schedule kick 20 / snare 10 / hat 20 /
  bass 40 / arp 0 over 20 beats (pure sudden-death rhythm), HARD
  unchanged at 140 BPM.
- **pure-sudden offline render: PASS on rhythm counts, 0 page
  errors** — same counts as above; RMS about -19.0 to -18.1 dB.
  Honest flag: offline peak measures +2.45 to +3.87 dBFS for the
  EASY/NORMAL songs, and the pre-existing sudden-death `music()`
  baseline also peaks above 0 dBFS (+2.65 to +2.95 dBFS), so this is
  existing gain staging to re-check by ear, not a rev190-only claim
  of clean headroom.
- **hard-portrait harness:** attract tutorial below the JetBrains
  flag (top 128 at 360x800) and NEXT DUEL whole in portrait
  (right 352/360, no scroll overflow) — both ok. HARD portrait note
  size measured 13.2 vs 18 for EASY portrait. Under 4x CPU throttling
  in headless Chromium the beat measured only 4.9 fps (HARD portrait)
  and 6.8 fps (EASY portrait) — software-rendered headless numbers,
  **not** a physical-phone lag verdict; Ilham's Infinix playtest
  decides.

Screenshots: `docs/screenshots/booth-attract.png`,
`call.webp`, `beat.webp`, `board.webp`,
`circle.webp` captured fresh from the preview file (1280x720,
PERFORMANCE FULL, booth mode, 0 page errors; board seeded for display),
plus `operator-portrait.webp` and `end-cpu-loss.webp` from
the operator/end-title harnesses. Honest limits: headless is not a
physical phone — Infinix lag/feel, real QR camera scan, two-phone
hotspot, booth monitor and physical gamepad remain unproven, and
Ilham's finger playtest verdict is still open.

## Previous verification — rev144–rev186 (14–16 December 2026)

Each revision was verified headless (Playwright Chromium, phone and/or
desktop as stated) in its preview before joining the chain that became
rev185; rev186 is glyph/title-spacing/favicon polish only on top of
rev185, gameplay unchanged, with the live md5/meta/cache stated above. Counts below are exactly the counts in each revision's report;
where a report states ALL PASS without a count, no count is invented.

- **rev144–rev148:** EARLY/LATE feedback (GOOD · EARLY/LATE, EARLY/LATE
  -60), visual hierarchy, claim anti-mistap, polish, twist/booth audit
  fixes — each **ALL PASS, 0 JS/page errors** (desktop 1280x720 and
  phone 390x844 where stated).
- **rev149–rev150:** QR offline fallback and offline arena-poster card
  for all named winners — **ALL PASS, 0 JS/page errors**, QR payload
  decoded and checksum valid.
- **rev151 / rev152:** card design B arena poster, QR intact, KOTH lock,
  drawer — **93 checks PASS, 0 JS/page errors** each.
- **rev153:** 15 new chiptune tracks (5 EASY / 5 NORMAL / 5 HARD decks;
  25 patterns in total in the SONG picker, AUTO + 25) — **148 checks
  PASS, 0 JS/page errors**, including mock audio-graph scheduling,
  deck no-repeat selection and sudden death ORIGINAL.
- **rev154 / rev155:** end layout + phone audio/render performance
  (**160 checks PASS**), no decorative particles on phones
  (**168 checks PASS**), 0 JS errors.
- **rev156 / rev157:** audit fixes (**186 checks PASS**), second audit
  pack + adaptive CPU Arrow HARD (**187 checks PASS** plus 21 capture
  checks), 0 JS/page errors.
- **rev158 / rev159 / rev160 / rev161:** operator custom English
  confirmation popups (**34 checks PASS**), claim guard against
  Enter-spam duplication (**38 checks PASS**), operator-only KOTH queue
  removal (**18 checks PASS**), operator panel closed completely
  mid-match (**30 checks PASS**) — headless phone 390x844 + desktop
  1280x800, 0 JS errors, 0 native dialogs.
- **rev162 / rev163 / rev164:** Circle Drop (**32/32 PASS**), mirrored
  Circle + mirrored Arrow Dance (**50/50 PASS**), coloured pads, gold
  glow distinct from yellow, operator gamepad tester (**65/65 PASS**) —
  0 JS errors. Gamepad tester checks use mocked pads.
- **rev165–rev168:** phone-controller prototype only. It was **removed
  in rev169** and is not in rev185; no phone-controller claim is made.
- **rev169:** phone controller removed completely (no menu, room QR,
  relay or websocket strings in the file), Circle/Arrow phone pads in a
  row aligned exactly under their lanes (pad/lane centres identical,
  0 px difference; superseded by rev180 PC-only Arrow/Circle, phones
  forced to Classic Tap) — all checks PASS after the solo rerun,
  0 JS errors.
- **rev170 / rev171 / rev172 / rev173:** landscape fix, manual-only
  fullscreen, weak-phone auto reduced motion (**28/28 PASS**); crowd
  keeps moving in reduced motion (**16/16 PASS**); landscape neat + tap
  feel (**23/23 PASS**); attract tap does not start initials, end
  landscape tidy, thick yellow line, bigger notes (**32/32 PASS**) —
  0 JS errors.
- **rev174:** slim long-note capsules, Arrow/Circle human early catch to
  190 ms before the line as GOOD · EARLY (220 ms with call edge, CPU
  excluded, Classic/Perfect unchanged), CPU EASY genuinely easy
  (beginner simulation win rate 95.0% Classic / 97.6% Arrow / 97.5%
  Circle) — **16/16 PASS, 0 JS errors**.
- **rev175:** Classic Tap escalating spam penalty (40 / 80 / 120, max
  160, combo breaks, spam taps in the accuracy denominator) plus
  portrait neat pass — headless verified in the preview chain (its
  folder records no check count, so none is claimed here);
  physical-phone tap/haptic feel remains the builder's playtest.
- **rev176:** spin wheel keeps turning in reduced motion
  while heavy effects stay trimmed — headless 390x844, **14/14 PASS,
  0 JS errors**, reduce-motion on and off. Preview origin md5
  `1f3377a545f3a34e4d5eec09f0095d90`; live index md5
  `47597a3dd2622cfab67156f8880dd7e3` (version meta rev176),
  service-worker cache rev176, card.html rev140 unchanged.

- **rev178 (audit fixes):** HOW TO PLAY can be skipped with keyboard or
  gamepad after 1 second; a solo CPU loss reads CPU WINS / TRY AGAIN and
  the leaderboard lists winners only, so 0-win entries are hidden; the
  FOXY bubble stays hidden during the wheel, reveal and end screens; on
  desktop the QR no longer covers REMATCH / CONTINUE.
- **rev179 (KOTH and booth hardening):** fixed a fatal KOTH bug where
  deleting a pending challenger could break the queue; Classic Tap spam
  was re-simulated (300 ms spam against EASY drops from 100% to 12% win
  rate); Arrow Dance HARD CPU is no longer inverted; a booth visitor
  cannot turn off the operator's PERFORMANCE FULL choice through reduce
  motion or by leaving kiosk fullscreen; attract queue overlap is 0;
  corrupt localStorage is sanitised instead of crashing; a full queue
  reads QUEUE FULL; the portrait board stays whole.
- **rev180 (Arrow/Circle PC-only):** attract and end-screen overlap is
  fixed in landscape and portrait; KOTH REMATCH is disabled while a
  champion or queue is live; long notes are slimmer in landscape;
  **Arrow Dance and Circle Drop are PC / booth-monitor only** — phones in
  portrait or landscape are forced to Classic Tap, including direct
  `?arrow=1` / `?circle=1` links, and phone Settings/operator rows label
  Arrow/Circle PC ONLY and stay locked. Phone Arrow/Circle pads from
  earlier revisions are superseded by rev180 and are not a current
  feature.
  **Superseded on 28 December 2026:** phones can play Arrow Dance and Circle
  Drop vs CPU. Two players on one phone still get Classic Tap. Checked with
  emulated touch at 360x740 and 740x360, not yet on a physical phone.
  Two-player Arrow/Circle also checked with emulated two-finger touch at
  1024x768, 1024x600, 910x512, 853x480, 800x1280 and 600x960.
- **rev181 (FOXY voice):** FOXY's KOTH voice line is no longer cut off;
  the beat waits for her voice to finish.
- **rev182 (CSV and layout):** CSV rounds are always exported
  winner-first under a `rounds (winner first)` header, with older saved
  data migrated; black side columns in landscape are gone; the ARENA
  POSTER no longer covers FOXY.
- **rev183 (warmer chiptune):** match chiptune runs through a warmer
  5600 Hz filter, the octave sparkle is removed and the arp plays
  eighth notes; tempo is unchanged (EASY 100, NORMAL 120, HARD 140,
  sudden death 160 BPM).
- **rev184 (disco gate):** disco effects run only in PERFORMANCE FULL
  or full desktop booth mode; LOW / POTATO / reduce-motion / phone AUTO
  are clean from the first frame.
- **rev185 (playtest fixes and phone lag):** ARENA POSTER / ILH card
  text is no longer doubled, the PERFECT pop no longer shows behind the
  attract panels, and portrait NEXT DUEL is no longer cut off. The
  phone-lag cause was an oversized canvas DPR: phone AUTO/LOW now caps
  DPR at 1.0, disables shadowBlur and rebuilds the background at most
  30 times per second (4x CPU-throttled AUTO landscape: attract
  12.8 to 19.7 fps, beat 16.6 to 26.0 fps). PERFORMANCE FULL and PC are
  not reduced. Verified headless **115 pass, 0 fail, 0 JS errors**.
  Honest limits: headless is not a physical phone, gamepad evidence is
  mock-only with a physical stick untested, the QR card is a
  client-side souvenir rather than prize proof, playtesting is solo by
  Ilham, and there is no phone-controller mode.
- **rev177:** Settings `PERFORMANCE: AUTO / FULL`
  judge toggle — AUTO default keeps weak-phone auto reduced motion
  and particles off; FULL forces full particles/effects, saved across
  reload, adaptive tier cannot lower it; booth visitors locked
  OPERATOR ONLY, operator panel select. Headless weak-phone
  simulation (deviceMemory 1, 2 cores), **60/60 PASS, 0 JS errors,
  0 native dialogs**; Classic / Arrow / Circle matches complete in
  FULL, landscape and desktop regression pass. Preview origin md5
  `928c180c59a7e7d9b31ef812b7b24a41`; live index md5
  `104076eb53345e76adbbb1609ed9e08c` (version meta rev177),
  service-worker cache rev177, card.html rev140 unchanged.

## Previous verification — rev142/rev143 (14 December 2026)

Run from the repo root after `npm i -D playwright` and
`npx playwright install chromium`:

```sh
node tests/verify-fox-call-streak.mjs
node tests/verify-rev142-call-preview.mjs
node tests/verify-rev142-dpad-cross.mjs
node tests/verify-rev143-booth.mjs
node tests/verify-rev143-operator-controls.mjs
node tests/sim-booth-rev143.mjs
```

The rev142/rev143 scripts import Playwright normally, resolve `index.html` from
the repo root, and write screenshots under `tests/shots/`.

- **FOXY CALL streak (`verify-fox-call-streak.mjs`, ALL PASS, 0 JS/page
  errors):** in solo CPU, RUSH losing to HOLD twice moves `foxCallL`
  0 -> 1 -> 2 while `foxCallW` stays 0; `foxSmartRound()` then shows the
  visible bubble "Two calls lost in a row — he is reading your RUSH. Mix
  it up!" and records it in `foxSmartLog` (screenshot:
  `tests/shots/fox-call-streak.png`). A following CALL win resets
  `foxCallL` to 0 and raises `foxCallW` to 1; a draw resets both; with
  `cpu=false` (two-player mode) the streak and log do not change.
- **Rev142 CALL preview (`verify-rev142-call-preview.mjs`, ALL PASS,
  0 JS/page errors):** phone Arrow, phone Classic and desktop Arrow at
  HARD. Arrow previews are dimmed with `pointer-events:none` during CALL,
  Classic BEAT previews at opacity 0.55, beat input stays inactive until
  BEAT, reveal keeps the pads visible, and simultaneous two-pad touch
  registers in BEAT.
- **Rev142 phone d-pad cross (`verify-rev142-dpad-cross.mjs`, ALL PASS,
  0 JS/page errors):** phone 390x844 CALL preview and BEAT pads form the
  same cross for both coaches; BEAT pads measure 57x48 px; desktop pads
  remain in a row; multi-touch registers.
- **Rev143 booth hardening (`verify-rev143-booth.mjs`, ALL PASS,
  0 JS/page errors):** desktop booth boots rev143; mocked WakeLock
  re-acquires after release (1 -> 2), does not request while hidden, and
  requests again on visibility return (2 -> 3). Six booth Settings rows
  are disabled `OPERATOR ONLY`; tapping MODE/SOUND changes neither booth
  mode, sound, URL nor storage. Settings, pause and operator idle screens
  show STILL THERE and return to attract with champion, queue and
  leaderboard intact. Standard Settings remain unlocked. Phone booth
  Settings stay locked and a Quick Duel reaches claim/end QR.
- **Rev143 operator controls (`verify-rev143-operator-controls.mjs`,
  ALL PASS, 0 JS/page errors):** desktop and phone operator panels expose
  MODE, BEAT STYLE and 26 THEME options; staff can switch Arrow/Sunset,
  standard/booth and Classic/CLOUD9 ARENA while visitor Settings remain
  locked; the three controls disable during a match and re-enable after
  force-end; phone controls fit 390 px without horizontal overflow.
- **Rev143 booth simulation (`sim-booth-rev143.mjs`, 18/18 checks PASS,
  0 JS/page errors):** 32 simulated visitors (24 Quick Duel visitors in
  12 matches + 8 KOTH queue visitors). Ten Quick Duel winners claim
  initials, one skips, one abandons claim to idle attract; NEXT DUEL is
  capped after two uses; abandoned Settings/pause return to attract;
  KOTH queue fills 8/8, two champion matches complete, a third is
  abandoned by pause-idle with champion CYA and queue DIA/ELI/FAY/GIL/HAL
  intact; final leaderboard has 13 entries. Honest acceleration: match
  outcomes are forced with `endMatch()` after matches really start, and
  JOIN/IDLE TIMEOUT is set to the 5-second minimum; menu/claim/queue/
  pause inputs are real UI events.

Historical logic-suite instructions and results follow.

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
- **rev19 (end screen waits for FOXY's line + per-difficulty BPM +
  rematch rolling cycle, 6 December 2026): 42/42 checks ALL PASS, 0 page
  errors** — `tests/probe-rev19.mjs`: static 13/13 (9 s transition now
  requires `!foxSpeaking` in all cases, old loss bypass gone, KOTH 3 s
  guard intact, BPM array `[100,120,140][df]`, fast/speed = base +10,
  no hardcoded 130 BPM, sudden death still 160 BPM, `REMATCH_CYCLE`
  `[28,26,27]`, rematch pools `[26,27,28]` ×3, no weighted pool left,
  rev17 celebrate guard + rev18 silent guard intact); loss end
  (`cpu=true, wins=[0,3]`): rematch line 28 plays to completion (audio
  3025/3060 ms, speaking window 3132 ms) before the end screen leaves
  at 9066 ms; guard proof — a forced 3840 ms line at ~8 s holds the end
  screen until 12088 ms (speaking through the 9 s mark, transition only
  after the line finishes); win end (`cpu=true, wins=[3,0]`): win line 25
  plays to completion (2614/2641 ms) before attract at 9125 ms; KOTH win
  (new champion): champion line 21 completes before the NEXT CHALLENGER
  countdown at 6183 ms; BPM measured three ways per difficulty (BD,
  recorded beat time, live kick intervals — all agree): EASY 100 (BT
  0.6), NORMAL 120 (BT 0.5), HARD 140 (BT 0.4286), fast twist NORMAL 130,
  SPEED UP wild HARD 150 (faster than the HARD base 140) and EASY 110,
  sudden death 160 (BT 0.375) in all modes; all note times sit on the
  beat grid (0 off-grid of 19, max 9750 ms < 20 beats), so music and
  notes stay in sync; rematch rolling over 9 patient losses: exactly
  28,26,27,28,26,27,28,26,27 — first loss plays 28, then it rotates, 28
  in 3/9, no line repeats twice in a row, none silent; forced
  `foxSay(28)` audio plays (currentTime 0.7 s after 800 ms, bubble text
  correct); win flow still celebrates (150 particles). Diagnosis: the
  9 s end→attract transition had a loss-branch bypass
  (`cpu&&champ==1||...`) that ignored `foxSpeaking` — any queueing delay
  or phone audio latency could push FOXY's line past the 9 s wall and
  `go()`'s `foxStop()` cut it mid-line; the win branch was already
  guarded, the loss branch was not. The BPM was a single 120 BPM constant
  in `startBeat()` (`BT=.5`, fast/speed hardcoded 130) for all
  difficulties; it is now `BPM=[100,120,140][df]` with fast/speed as
  base +10. The rematch rotation was random-weighted
  (`[26,27,28,28]`, ~48% for 28) so 28 could still go unheard across a
  short session; it is now a deterministic cycle starting at 28. The
  live file is md5-verified.
- **rev20 (service worker update delivery, 6 December 2026): 24/24 checks
  ALL PASS, 0 page errors** — `tests/probe-rev20-sw.mjs`: static 8/8 (old SW
  confirmed cache-first with a cache name pinned to the `?v=` game version,
  new SW cache version `rev20`, network-first branch for index.html with
  `cache.put` of the fresh copy, skipWaiting + clients.claim kept,
  card.html not in the asset list, old-cache purge on activate kept);
  staged update path in headless Chromium — old SW active with cache
  `...:9.3.0-offline-game`, stale (simulated rev18) version served after
  reload; after deploying the new sw.js + rev19 index.html, the new SW
  installed on the next navigation, purged the 9.3.0 cache, and the fresh
  rev19 served after one more reload (markers `REMATCH_CYCLE=[28,26,27]`
  and `BPM=[100,120,140]`); an index.html change then landed on a plain
  reload with no SW change (network-first proof for future updates);
  with the staging server killed, the game still loaded from the cache
  fallback and reached attract, serving the cached rev19; card.html is in
  no SW cache and still fetches from the network; rev19 game code
  untouched (BPM, rolling cycle, rev17 celebrate guard, rev18 silent
  guard all still present in the served file); the live sw.js is
  md5-verified and index.html is still the rev19 md5.
- **rev21 (Chip Tune Beat menu/attract music, 6 December 2026): 38/38 checks
  ALL PASS, 0 page errors** — `tests/probe-rev21-menu-music.mjs`: static 15/15
  (MENU_TRACK data URI present, decodes to ~918 KB mono 64 kbps MP3,
  menuAudio loop+preload, menuTrackVol defined, menuStart plays MENU_TRACK
  with no synth interval, attract/how-only guard with no demo, menuStop
  pauses menuAudio, old synth interval gone, setVol updates menuAudio, BPM
  [100,120,140] intact, REMATCH_CYCLE [28,26,27] intact, foxSay +
  startBeat + music1–10 intact, go() still toggles menuStart/menuStop);
  no autoplay on load (mmOn=0, menuAudio paused, interacted=0, no src yet);
  first tap unlocks audio and the menu track plays (mmOn=1, currentTime
  advancing ~2 s in 2 s, volume 0.55) and loops (jumped to 113.5 s of the
  114.63 s track, wrapped past the end and kept playing); FOXY line 2
  speaks in attract while the menu track keeps playing underneath, and
  the track is still playing after the line finishes; tap to play goes to
  the name screen and the menu track stops; an EASY CPU match reaches
  beat with BD=12000 (100 BPM), match music running, menu track off;
  after the match ends and the game returns to attract, the menu track
  resumes; with the server down the game loads from the SW cache and the
  menu track plays offline; rev19 regression re-run 42/42 ALL PASS, 0
  page errors; the live file is md5-verified.
- **rev22 (per-difficulty match music, 6 December 2026): 35/35 checks
  ALL PASS, 0 page errors** — `tests/probe-rev22-ingame-music.mjs`: static
  17/17 (MATCH_EASY / MATCH_NORMAL / MATCH_HARD / MATCH_SD data URIs
  present, matchTrack element loop+preload, matchTrackStart /
  matchTrackStop / matchTrackVol defined, startRound hooks matchTrackStart,
  endMatch stops the track, setVol covers matchTrack, no synthesized music
  scheduled in startBeat, SONG button removed from the pause menu, rev21
  MENU_TRACK + menuAudio + menuStart intact, rev19 BPM array +
  REMATCH_CYCLE + 9s guard intact, FOXY 28 lines intact); EASY plays the
  Chiptune Gameboy Loop (100 BPM, 38.4 s) and loops (seek to duration-1,
  wrapped to ~0.65 s and kept playing); NORMAL plays the Long Chiptune
  Game Loop (120 BPM, 64.0 s); HARD plays Level Select (140 BPM, 64.6 s);
  sudden death switches to Boss Room (160 BPM, 57.1 s); a silent round
  pauses the track (mtOn=0) and the next non-silent round resumes it; the
  track stops at match end and the menu track resumes on attract; FOXY
  line 28 still plays on the end screen; no audio fetches (tracks are
  embedded, only index.html / sw.js / manifest requested); rev19 regression
  re-run 41/42 — the one miss is the old synth-kick check (it measured the
  removed synthesized kick drums, obsolete now the music is a recorded
  track), all BPM / note-grid / rematch-cycle / end-screen checks pass;
  the live file is md5-verified.
- **rev23 (five rotating match tracks + tick+kick beat + demo sound, 6 December 2026): 37/37 checks
  ALL PASS, 0 page errors** — `tests/probe-rev23-rotation-beat-demo.mjs`: static
  18/18 (ROT_TRACKS with 5 entries, BEAT_TICK present, old MATCH_EASY /
  MATCH_NORMAL / MATCH_HARD / MATCH_SD consts gone, no MATCH_* refs left,
  menu track kept, rotation globals + hc_track_rot persistence,
  matchTrackStart uses rotation, beat decode in aud(), matchTrackVol
  lowered to 0.3/0.35, beat tick scheduled in startBeat, beat fallback
  tone, menuStart guard allows demo, startDemo calls menuStart, rev19 BPM
  array + REMATCH_CYCLE + 9s guard intact, FOXY intact); beatBuf decoded
  (AudioBuffer ready) and beatGain is 1.0; 6 matches cycle
  rot0,rot1,rot2,rot3,rot4,rot0 in order and the track stays fixed within a
  match (round 2 does not switch); tracks are full ~2 min songs
  (119.9 s, one 104.5 s) that loop and play; match track volume is the
  lowered 0.35*VOL; a real NORMAL match schedules ~20 beat ticks in one
  round (0 -> 20) and 40 over two rounds, with the match track still
  playing under the ticks; the menu track plays on attract, PLAYS during
  the demo (was silent — time advances), and keeps playing after the demo
  ends; the track stops at match end; FOXY line 28 still plays on the end
  screen; no audio fetches (tracks are embedded, only index.html / sw.js /
  manifest requested); rev19 regression re-run 41/42 — the one miss is
  the old synth-kick check (obsolete, same as rev22); the live file is
  md5-verified.
- **rev24 (20 transcribed chiptune patterns + per-round deck + SONG picker, 7 December 2026): 33/33 checks
  ALL PASS, 0 page errors** — `tests/probe-rev24-chiptune.mjs`: static
  15/15 (20 music functions, MFN 20, SGL 21, zero ROT_TRACKS / BEAT_TICK /
  beatBuf / beatGain / matchTrack / hc_track_rot refs, MENU_TRACK +
  menuAudio kept, menuStart guard allows attract/how, startDemo calls
  menuStart, chiptune scheduled in startBeat (beats 0-9 + 10-19), silent
  twist = no music, song deck built from MFN + shuffled, sg preference
  forces one pattern, SONG button in pause menu, rev19 BPM array +
  REMATCH_CYCLE + 9s guard intact, FOXY intact, file ~4.5 MB vs rev23
  11.4 MB); the menu track plays on attract (time advances), PLAYS during
  the demo, and keeps playing after the demo ends; a real match plays 3
  rounds with all-different patterns (sn 14, 7, 10 — RETRO HEART, SELECT
  FIRE, RETRO DREAM) and the chiptune schedules oscillators in the beat
  phase (54 -> 103 in round 1); the SONG button cycles sg 0->1->2->3 with
  matching SGL names (NEON RUSH, GAMEBOY LOOP, GAMEBOY ARP) and persists
  to localStorage; FOXY line 28 still plays on the end screen; no audio
  fetches (only index.html / sw.js / manifest requested); rev19 regression
  re-run 42/42 — the old synth-kick check passes again now the chiptune
  kick is back; the live file is md5-verified.
- **rev25 (2-player end-screen FOXY line fix, 7 December 2026): 41/41 checks
  ALL PASS, 0 page errors** — `tests/probe-rev25.mjs`: static 14/14
  (finalLine no longer cpu-gated, 2P win plays line 12 exactly, CPU/KOTH
  win rotation [12,25] kept, 2P loss end screen uses rematch2p [26,27],
  CPU loss cycle [26,27,28] kept, REMATCH_CYCLE [28,26,27] intact,
  rematchTaunt flags declared, endMatch arms the taunt on a plain 2P end,
  rematch() moves the arm to the round-1 flag, endName() clears a stale
  arm, enterCall round 1 plays 28 when the taunt is pending, line 12 +
  line 28 text intact); end-screen cases — 2P P1 win plays line 12
  exactly (never 28) with the taunt armed, 2P P1 loss plays line 26/27
  (never 28, no win line, rematch cycle untouched) with the taunt armed,
  CPU P1 win plays a win line (12/25, never 28), CPU P1 loss plays
  rematch line 28 first in the cycle (no win line, no taunt armed);
  rematch flow — after a 2P win and after a 2P loss, pressing REMATCH
  plays line 28 at round 1 (crowd-pick line 9 first, then 28 at 'call',
  no 'open' line, flag consumed), after a CPU loss REMATCH plays the
  normal 'open' line at round 1 (no 28), and a fresh match started after
  a 2P end without REMATCH plays the 'open' line at round 1 (no 28, no
  flag leak); 2P win still celebrates (150 particles); rev19 regression
  re-run 42/42; the live file is md5-verified.
- **rev26 (2-player end-screen headline fix + bouncy match music, 7 December 2026): 57/57 checks
  ALL PASS, 0 page errors** — `tests/probe-rev26.mjs`: static 26/26
  (headline ternary no longer cpu-gated, rev25 finalLine intact, 2P win
  line 12, headline drawn at the top of the end screen, GAME OVER occurs
  exactly once; MFN [bee1..bee5,music], SGL AUTO + 5 bouncy names + Original, no
  music2-20 tokens or functions or old R arrays, music1 ROOT/MEL +
  function byte-identical, all 5 bee1..bee5 arrays + functions, HARD/SD routing
  to music1, bee-only deck, manual SONG pick wins, stale saved sg clamped
  to 6, MENU_TRACK + menuStart kept); the menu track plays on attract
  (mmOn=1, src=MENU_TRACK, not paused); MFN/SGL composition by function
  identity; EASY rolls all 5 bouncy patterns with no repeat and reshuffles
  after 5 (deck len 5, pos 1), NORMAL plays bouncy patterns only, HARD +
  sudden death play music1 every round, SONG picks override difficulty
  (LOBBY LOOP on HARD plays bee3, ORIGINAL on EASY plays music1, PRACTICE
  ROOM on HARD plays bee1); 2P P1 win headline "You're the winner!"
  with FOXY line 12, 2P P1 loss headline GAME OVER with FOXY 26/27, CPU
  P1 win headline "You're the winner!" with FOXY 12/25, CPU P1 loss
  headline GAME OVER with FOXY 28; rev19 regression re-run 42/42; the
  live file is md5-verified.
- **rev27 (4 new chiptunes + theme-matched music + trumpet lead, 7 December 2026): 66/66 checks
  ALL PASS, 0 page errors** — `tests/probe-rev27.mjs`: static 33/33
  (no rival-game name string in index.html, all 4 new functions + arrays
  exact, MFN 10 patterns with music1 last, SGL 11 entries, stale saved sg
  clamped to 10, THEME_SONG 25 entries matching the documented vibe
  groups, deck uses THEME_SONG[th] and rebuilds on theme change, HARD/SD
  routing to music1 intact, SONG pick wins, lead gain .12 in all 10
  functions with the music1 square-wave lead sound kept and no .07 left,
  music1 ROOT/MEL byte-identical, bass unchanged, rev25 finalLine and
  rev26 headline fixes intact, MENU_TRACK kept); MFN/SGL/THEME_SONG
  composition by function identity (10 patterns, 11 SGL entries, 25
  themes); theme deck — CLOUD9 plays only its bright group [0,2,4],
  MIDNIGHT only its dark group [8,5], DISCO only its groove group [6,1],
  GALAXY only its heroic group [7,9], LAVA only its energy group [3,5],
  CANDY only its bouncy group [1,4]; across 6 rounds every round plays a
  chiptune from its own theme's group and the theme changes; HARD +
  sudden death play music1 every round; SONG picks override difficulty
  (DRIVE on HARD plays drive, GROOVE on EASY plays groove, NIGHT on HARD
  plays night, HERO on NORMAL plays hero, ORIGINAL on EASY plays
  music1); offline render confirms the trumpet lead is clearly audible
  but balanced (lead/rhythm RMS 0.24, lift 1.65x over the old .07 lead);
  rev19 regression re-run 42/42; the live file is md5-verified.
- **rev28 (first-time hint + song renames + menu-track re-encode + SW card
  cache + dead-code cleanup, 7 December 2026): 66/66 + 42/42 + 7/7 + 38/38
  + 13/13 checks ALL PASS, 0 page errors** — release gate re-run
  (`tests/probe-rev27.mjs` 66/66) and rev19 regression (`tests/probe-rev19.mjs`
  42/42) after every change; hint screen (`tests/probe-2-2.mjs` 7/7:
  hint shows before a new player's first match, tap skips into the match,
  `hc_hint_seen` saved, second match skips the hint); menu music
  (`tests/probe-rev21-menu-music.mjs` 38/38: MENU_TRACK now ~459 KB mono
  32 kbps, plays on attract only after first-tap unlock, loops, stops in
  matches, resumes on attract, plays offline); service worker
  (`tests/probe-2-7.mjs` 13/13: `card.html` cached, served offline with a
  different query string via `ignoreSearch`, end-screen "NEEDS INTERNET ON
  YOUR PHONE" note visible in both layouts, screenshot-verified);
  listen comparison for the re-encode (RMS within ~5% per segment, no
  clearly audible loss); balance simulation after the rev29 rebalance
  (`tests/gate-balance-rev29.mjs`: 1,200 CPU-vs-CPU matches, 5,024
  rounds — rhythm side wins 75.9% of matches vs 73.3% for more CALL
  wins, disagreements 51.8% / 48.2%, verdict BALANCED; CALL bonus
  +200 → +400 hype);
  stale cleanup (3 dead functions deleted: `bpop`, `streakGet`, `dBubble`,
  each verified 1 reference before removal); the live files are
  md5-verified (index.html 3,894,124 bytes, sw.js rev28).
- **Version meta is `9.3.0`** (asserted by the C1 suite); the service
  worker registers; the game makes zero network requests while playing.

## What is tested (41 cases)

| Group | Cases | What is proven |
|---|---|---|
| Meta | 4 | Version meta is `9.3.0`; no seeded defaults (`SEEDS=[]` — the leaderboard starts empty and fills from real players); a real player's row is never tagged; the harness patches the served test page to the current version. |
| RPS | 11 | `beats()`: RUSH > FAKE, FAKE > HOLD, HOLD > RUSH, the two losing pairs, same call = DRAW. `endCall()`: RUSH vs FAKE gives P1 the edge + 400 hype; same call gives no edge; only P1 locked gives P1 the edge; nobody locked gives no edge. |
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
  sudden death vs 10000 ms normally (NORMAL difficulty; EASY 12000 ms,
  HARD 8571 ms). Measured beat grid: 0.375 s per beat in sudden death vs
  0.5 s normally (NORMAL) — the beat is genuinely faster, matching the
  in-game "SUDDEN DEATH - FASTER BEAT!" banner and the README's
  "a faster beat". The base tempo is set by difficulty since rev19 (EASY
  100, NORMAL 120, HARD 140 BPM); sudden death stays 160 BPM in all
  modes.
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
  (`docs/gameplay.gif`, 19.3 s, 7.7 MB, 8 fps).

## Booth soak + gamepad verification — 13 December 2026 (rev140 soak, rev141 gamepad)

Build verified in this historical section: game **v9.4.3 rev141** +
coach card **rev140** (13 December 2026). Every number below is measured,
not estimated.
Headless numbers are labelled headless; they do not replace a
real-device playtest.

### Booth soak — 30 back-to-back sessions (rev140)

Method: headless Chromium (Playwright), viewport 1280x720, booth mode
(`?booth=1`), one page, 30 sessions back to back with no reload:
20 Quick Duel starts + 10 King of the Hill matches (champion SKY,
queue ACE/FOX). Each session had to reach live gameplay
(wheel/hint/call/beat), then reset cleanly to attract, exactly the
cycle a booth queue produces. FPS sampled by requestAnimationFrame
for 1 second every 5th session.

Results:

- **30/30 sessions reached gameplay, 30/30 reset cleanly to attract.**
- **0 JS errors** across all 30 sessions.
- FPS samples (headless software rendering): 45, 47, 59, 52, 50, 61
  (min 45, max 61, average 52.3). Headless rendering understates a
  real GPU device; treat as a floor, not a device claim.
- JS heap: 13.0 MB at start, 14.9 MB after 30 sessions (stable,
  no leak trend across the soak).

### Booth safety verification (rev140, ALL PASS)

- STILL THERE warning appears inside the idle window and never covers
  the QR; idle end screen resets to attract. Abandoned initials claim
  counts as SKIP. Idle name screen returns to attract with champion
  and queue intact.
- REMATCH is hidden and blocked (including the R key) while the KOTH
  queue is non-empty; Quick Duel NEXT DUEL is capped at 2 in a row.
- Operator FORCE END returns any stuck screen to attract without
  deleting leaderboard, champion, or queue.
- Standard mode end screen has no idle timer (verified separately).
- Brightness pulse: booth attract canvas luminance, 80 samples over
  4 seconds, range 3.42 (sd 0.78) before, 1.90 (sd 0.36) after — the
  bright/dim oscillation is roughly halved. QR contrast unchanged.
- Offline: service worker network-first index/card; headless offline
  reload returned HTTP 200 with Quick Duel present, 0 JS errors.
  QR decoded from screen captures (desktop and phone) in rev137;
  QR unchanged since.

### Gamepad verification (rev141, mocked pads, ALL PASS, 0 JS errors)

Method: headless Chromium with mocked `navigator.getGamepads`
(PlayStation pad as P1, Xbox pad as P2). No physical pad was tested —
the builder does not own one; that limit is stated, not hidden.

- Connect/disconnect mid-game: PAD P1/P2 CONNECTED popup appears and
  fades by itself, never covering gameplay pads or the end-screen QR;
  disconnect shows the keyboard/touch fallback popup and hints revert.
- PS icons (square RUSH / triangle HOLD / circle FAKE / cross BEAT)
  vs Xbox icons (X/Y/B/A) follow the pad id; CALL/BEAT/name/Arrow
  Dance labels, menu hint bar and HOW TO PLAY rows switch to match.
- Menu: cross/A select, circle/B back, d-pad navigate, Start
  pause/settings. CALL on face buttons and d-pad; Classic BEAT on
  cross/A; Arrow Dance on d-pad (primary), face diamond, shoulders
  L2 left / L1 up / R1 down / R2 right (Xbox LT/LB/RB/RT), and
  left-stick flick.
- Mixed input works: P1 on a PS pad while P2 stays on keyboard arrows;
  PC keyboard hints and Android touch hints follow the last input
  each player used. Keyboard/touch fallback verified unchanged.
- GAMEPAD TUTORIAL box in HOW TO PLAY renders without overflow at
  desktop 1280x720, phone portrait 390x844 and landscape 844x390.

### Honest limits

- I playtested it solo myself, on my phone and at the PC. No
  stranger-playtest and no two-human playtest are claimed.
- Real-device FPS, QR scan from a PC screen, A4 card printing and a
  physical gamepad are checked by hand before final submission;
  headless numbers above are not a substitute. The gamepad logic is
  mock-tested (including the rev164 operator tester); a physical stick
  has never been tested.
- There is no phone-controller mode in rev185 (prototype rev165–rev168
  removed in rev169), and reduced motion keeps the crowd and spin wheel
  moving by design while heavy effects stay trimmed.
- Clearing site data deletes the local leaderboard/KOTH state;
  operator instructions say preload online once, then run offline,
  and never clear site data during an event.


---

## Verification record (merged from VERIFICATION.md)

# Verification — HYPE CALL rev190 + historical audits (archive, superseded by rev197)

> **Update 19 December 2026 — rev190 live — docs, videos and Devpost synced:** game
> **v9.4.7 rev190** (pushed index md5
> `8f84e1e9de5c1bacf4d93713dcc03909`, version meta
> `9.4.7-rev190`, 4,759,137 bytes; commit `2e6e85c0`) + coach card rev140
> unchanged. This rev190 is the 18 December chain built on rev189g
> (celah/audit fixes, HARD portrait note spacing, operator-panel scroll
> and comment-leak fixes, FOXY point-wave-point loop and GAME OVER title
> on CPU loss, and pure sudden-death chiptune rhythm for the 10 EASY /
> NORMAL songs at unchanged 100 / 120 BPM) — it is **not** the abandoned
> 17 December rev190 FOXY-speaking preview. The public live build is
> now rev190; these docs, the rev190 screenshots, the public HD
> rev190 trailer / AI Workflow videos and the Devpost page are synced.
> The service-worker cache is rev190.
> Live-site verification:
> game and sw.js checked 19 December 2026. Honest
> limits: headless/solo playtest only; physical Infinix lag, real QR
> camera scan, two-phone hotspot, booth monitor and physical gamepad
> still unproven. The public HD rev190 trailer / AI Workflow Story
> links below are the current cuts; the older rev189g cuts are unlisted.
> Trailer: https://youtu.be/fT1UCJBCwIM — Workflow: https://youtu.be/mPN0CvgLuqQ.
>

> **Archive — Update 18 December 2026 — rev189g (superseded by rev190):** game **v9.4.4 rev189g** (index md5 `89046c223f397bd4575c0ab78889a70c`, version meta `9.4.4-rev189g`, service-worker cache rev189g) + coach card rev140 unchanged. Basis: Ilham's rev188 polished through rev189b–rev189f with the AI bot inside Bash.tv (doodle crowd, splash FOXY, glowing/smooth notes), then rev189g inspection/fixes with Muse outside Bash.tv (FOXY sad → point → motivating wave pose locked on CPU loss, portrait arena-poster/QR layout, landscape tutorial placement). Gameplay/BPM/scoring/storage unchanged from rev189f. Verified headless: fresh FOXY-lock harness 24 assertions pass, 0 page errors. Honest limits: headless/solo playtest only; physical Infinix lag, real QR camera scan, two-phone hotspot, booth monitor and physical gamepad still unproven. At that time screenshots/video links still showed rev185/rev186; they have since been replaced by the rev190 set above.

Current live build: game **v9.4.7 rev190** + coach card **rev140**
unchanged (19 December 2026), with service-worker cache **rev190**,
index md5 `8f84e1e9de5c1bacf4d93713dcc03909` (version meta
`9.4.7-rev190`). The rev189g build (meta `9.4.4-rev189g`, md5
`89046c223f397bd4575c0ab78889a70c`) is archive history below it;
docs/screenshot/video sync and the sw.js cache bump are done, see
the banner above. No stranger
playtest and no two-human playtest are claimed: the builder playtested
solo on phone and
PC, and the checks below are automated headless-Chromium verification.

## Rev190 verification at the time (18–19 December 2026, archive)

Rev190 was verified revision by revision in headless Chromium before
being assembled as the final preview: celah/audit fixes (KOTH
max-defenses champion rotation, booth colorblind not persisted,
operator focus and live-view throttling), HARD portrait Classic note
spacing and NEXT DUEL wholeness under 4x CPU throttling, operator
panel scroll-top/GAMEPAD TESTER visibility/no comment leak, end-title
and FOXY point-wave-point loop (static wave under reduce motion), and
the chiptune harnesses (EASY 100 / NORMAL 120 BPM pure sudden-death
rhythm counts, offline-render peak/RMS). Exact run results are in
TESTING.md. Honest limits: headless/solo only; physical Infinix,
real QR scan, two-phone hotspot, booth monitor and physical gamepad
unproven; live game and sw.js cache checked at rev190 on 19 December 2026.

## Previous rev144–rev186 verification (16 December 2026)

The rev144–rev186 chain was verified revision by revision in headless
Chromium (desktop, phone portrait 390x844 and phone landscape 844x390)
before this push: early/late feedback, claim guard against rapid-Enter
duplication, operator-only KOTH queue removal, operator panel locked
mid-match, Circle Drop mirrored colour lanes, Arrow Dance mirror,
gamepad tester (mock pads only — a physical stick has not been tested),
portrait/landscape layout with no overlap, crowd and spin wheel alive
under reduce motion, Arrow/Circle early catch, CPU EASY rebalance and
the Classic spam penalty, the rev177 PERFORMANCE AUTO / FULL
judge toggle (AUTO default weak-phone safe, FULL forces full
particles), and the rev178–rev185 chain: audit fixes (HOW TO PLAY
keyboard/gamepad skip after 1 s, solo CPU loss CPU WINS / TRY AGAIN,
winners-only leaderboard, FOXY bubble hidden on wheel/reveal/end,
desktop QR clear of REMATCH/CONTINUE); KOTH pending-challenger delete
fix, Classic spam re-simulation (300 ms spam vs EASY 100% to 12%),
Arrow HARD CPU no longer inverted, visitor cannot undo operator
PERFORMANCE FULL, attract queue overlap 0, corrupt localStorage
sanitised, QUEUE FULL, portrait board whole; attract/end overlap
fixed, KOTH rematch disabled while champion/queue live, slimmer
landscape long notes, and **Arrow Dance and Circle Drop PC /
booth-monitor only** with phones (portrait and landscape, including
`?arrow=1` / `?circle=1`) forced to Classic Tap and phone rows
labelled PC ONLY; FOXY KOTH voice no longer cut off with the beat
waiting for her voice; winner-first CSV rounds with old-data
migration, no black landscape side columns, ARENA POSTER clear of
FOXY; warmer match chiptune (5600 Hz filter, no octave sparkle,
eighth-note arp, BPM 100/120/140 and sudden death 160 unchanged);
disco gated to PERFORMANCE FULL / full desktop booth and clean from
the first frame in LOW/POTATO/reduce-motion/phone AUTO; and rev185
card text not doubled, no PERFECT behind attract panels, portrait
NEXT DUEL whole, plus the phone-lag fix (phone AUTO/LOW DPR cap 1.0,
shadowBlur off, background rebuild at most 30/s; 4x CPU-throttled AUTO
landscape attract 12.8 to 19.7 fps, beat 16.6 to 26.0 fps; FULL/PC
not reduced). Each revision report records its own check count; the
rev176 spin check passed 14/14, the rev177 performance check passed
60/60, and rev185 passed **115 pass, 0 fail, 0 JS errors**. Honest
limits: headless is not a physical phone, gamepad evidence is
mock-only with a physical stick untested, the QR card is a
client-side souvenir rather than prize proof, playtesting is solo by
Ilham, and there is no phone-controller mode. See TESTING.md for the
per-revision numbers.

## Previous rev142/rev143 verification (14 December 2026)

Run from the repo root after `npm i -D playwright` and
`npx playwright install chromium`:

```sh
node tests/verify-fox-call-streak.mjs
node tests/verify-rev142-call-preview.mjs
node tests/verify-rev142-dpad-cross.mjs
node tests/verify-rev143-booth.mjs
node tests/verify-rev143-operator-controls.mjs
node tests/sim-booth-rev143.mjs
```

- **FOXY CALL streak:** solo CPU loses RUSH-vs-HOLD twice, `foxCallL`
  reaches 2, and the visible bubble/log record "Two calls lost in a row —
  he is reading your RUSH. Mix it up!" (`tests/shots/fox-call-streak.png`).
  A CALL win resets the loss streak and raises the win streak; a draw
  resets both; two-player mode (`cpu=false`) changes neither. ALL PASS,
  0 JS/page errors.
- **Rev142 Arrow/Classic preview:** phone Arrow, phone Classic and
  desktop Arrow at HARD keep beat input inactive during CALL, show the
  dimmed GET READY preview, reveal in the same layout, then register
  simultaneous multi-touch in BEAT. Phone BEAT pads form a d-pad cross at
  57x48 px per pad. ALL PASS, 0 JS/page errors. (Historical: since
  rev180 Arrow/Circle are PC / booth-monitor only and phones play
  Classic Tap only.)
- **Rev143 booth hardening:** six visitor Settings rows are disabled
  `OPERATOR ONLY`; tapping them does not change booth mode, sound, URL or
  storage. Settings/pause/operator idle screens warn STILL THERE and
  return to attract with champion, queue and leaderboard intact. Mocked
  WakeLock re-acquires after release and visibility return. Standard mode
  remains unlocked; phone booth reaches claim/end QR. ALL PASS,
  0 JS/page errors.
- **Rev143 operator controls:** MODE, BEAT STYLE and 26 THEME options work
  on desktop and phone, visitor Settings remain locked, controls disable
  mid-match and re-enable after force-end, and the phone panel fits
  390 px without horizontal overflow. ALL PASS, 0 JS/page errors.
- **Rev143 booth simulation:** 18/18 checks PASS across 32 simulated
  visitors (12 Quick Duel matches + 8-person KOTH queue), final
  leaderboard 13 entries, champion/queue preserved through abandoned
  pause-idle, 0 JS/page errors. Match outcomes were forced with
  `endMatch()` after real match starts and idle timeout was set to the
  5-second minimum; this acceleration is stated rather than hidden.
- **Limits:** gamepad evidence remains mocked PS/Xbox pads from rev141; a
  physical gamepad has not been tested because the builder does not own
  one. Headless results do not replace real-device checks.

## Historical simultaneous multi-touch audit (rev124)

Solo two-thumb + automated stress audit. This is the solo builder's own
two-thumb design validated by automated simultaneous-touch injection in
headless Chromium, on top of the 1,200 CPU-vs-CPU balance simulations.

## Method

- Bundle: `hype_call_rev124-bundle.html` (meta `9.4.3-rev124`,
  md5 `8d18a74ed16b021954678ffbceb72a70`, unchanged during the run).
- Viewport 390x844 (phone portrait), booth QUICK DUEL entry
  (`?booth=1`), touch enabled.
- Both thumbs are dispatched as **two touch points in one CDP
  `Input.dispatchTouchEvent` touchStart**, so Player 1 and Player 2
  land in the same browser input batch — not sequential clicks.
- Touch radius 12 px (fat-finger), offsets cycled across each button
  (centre, ±35–42% of width, ±30–40% of height).
- State (`pk` / rhythm notes) is reset between trials to isolate
  input handling; every `input()` call is logged with a
  `performance.now()` timestamp.
- Script: `rev124-multitouch-audit.mjs`; raw results:
  `rev124-multitouch-results.json`; screenshot:
  `rev124-shots/rev124-multitouch-call.png`.

## Results (144 simultaneous pairs, 144/144 registered, 0 JS errors)

| Phase | Trials | Result | P1–P2 handler delta |
| --- | --- | --- | --- |
| CALL (all 9 RUSH/FAKE/HOLD combos) | 72 | **72/72 exact picks**, no wrong/missing/extra input | median 0.3 ms, p95 0.5 ms, max 0.8 ms |
| Rhythm BEAT | 60 | **60/60 both players registered**; 58/60 pairs graded PERFECT/GOOD on both lanes (117/120 notes), 2 pairs outside the timing window due to CDP dispatch latency in the harness, inputs still registered | median 1.0 ms, p95 1.9 ms, max 2.6 ms |
| Dead gap between pads | 12 | **12/12 no conflict**: Chromium touch adjustment snaps a gap touch to the single nearest button; it never registers both players | — |

## Target geometry (390x844)

- CALL button: 56.7 x 184 px (min target 56.7 px, above the 44 px
  touch guideline).
- BEAT button: 182 x 90.5 px per player.
- Gap between the two pads: 10 px; a finger landing in the gap snaps
  to one side only (see above), never both.

## Frame timing (headless, software rendering)

- Frame time median 16.7 ms, p95 33.4 ms over 1,531 frames during
  the audit. Headless numbers are not real-phone numbers; they only
  show the input path stays responsive while both lanes are hammered.

## Booth soak + gamepad verification (rev140 soak, rev141 gamepad)

13 December 2026. Build verified in this historical section: game
**v9.4.3 rev141** + coach card **rev140**. Full detail in `TESTING.md`.

- **Booth soak (rev140):** headless Chromium 1280x720, booth mode,
  30 back-to-back sessions with no reload (20 Quick Duel + 10 KOTH):
  **30/30 reached gameplay, 30/30 reset cleanly to attract,
  0 JS errors.** FPS samples 45–61 (average 52.3, headless software
  rendering floor, not a device claim); JS heap 13.0 → 14.9 MB,
  stable across the soak.
- **Booth safety (rev140):** idle timeout with STILL THERE warning
  that never covers the QR, REMATCH blocked while the KOTH queue is
  non-empty, operator FORCE END with data intact, standard-mode end
  untimed — all verified headless, 0 JS errors.
- **Gamepad (rev141):** two standard-mapping pads with auto-detect
  (PS square/triangle/circle/cross vs Xbox X/Y/B/A icons, PAD
  CONNECTED popup, keyboard/touch fallback), shoulder-button Arrow
  Dance (L2/L1/R1/R2), GAMEPAD TUTORIAL in HOW TO PLAY. Verified
  headless with mocked PS + Xbox pads (connect/disconnect mid-game,
  menu, CALL, BEAT, Arrow Dance), 0 JS errors. A physical pad has
  not been tested yet — the builder does not own one.
