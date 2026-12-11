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
