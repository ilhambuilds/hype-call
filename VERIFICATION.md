# Verification — HYPE CALL rev190 + historical audits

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

## Current rev190 verification (18–19 December 2026)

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
