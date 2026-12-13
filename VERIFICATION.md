# Verification — simultaneous multi-touch (rev124)

Solo two-thumb + automated stress audit. No stranger/booth playtest is
claimed: this is the solo builder's own two-thumb design validated by
automated simultaneous-touch injection in headless Chromium, on top of
the 1,200 CPU-vs-CPU balance simulations.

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

13 December 2026. Current live build: game **v9.4.3 rev141** +
coach card **rev140**. Full detail in `TESTING.md`.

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
