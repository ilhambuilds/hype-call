# Tests

`npm test` runs these 7 suites in headless Chromium. `npm run test:quick` skips the slow ones.

| Suite | What it protects |
|---|---|
| `console-clean.mjs` | No console errors in the game, booth, board and card |
| `playtest-log.mjs` | The anonymous booth log and its CSV |
| `koth-end-rev194.mjs` | King of the Hill end screens and leaderboard |
| `particles-removed-rev195.mjs` | Removed decorations stay removed |
| `fox-burst-single-voice-rev196.mjs` | FOXY never talks over herself |
| `offline-slow-network.mjs` | The game reopens offline and on stalled Wi-Fi |
| `audit-overlap.mjs` | Nothing overlaps or gets cut off across screen sizes |

`evidence/` holds the leaderboard, event name, debugger and mutation checks. `archive/` and the `verify-*` scripts belong
to older versions. Results: [docs/TESTING.md](../docs/TESTING.md).
