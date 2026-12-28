# JetBrains workflow proof — HYPE CALL

Honest history lives in [WORKFLOW.md](WORKFLOW.md). This file is the
concrete, checkable proof list for the current live build
**v9.4.18 rev201** (26 December 2026). Proven on the agent machine
with Ilham's licence (Ilham Only, valid to 31 January 2027): WebStorm
editor inspection, CSV tests in the WebStorm terminal (10/10), and a
breakpoint session stopped in [`tests/evidence/debug-probe.mjs`](../tests/evidence/debug-probe.mjs) with Variables
inspected (rows, totalWins, event, leaderboard) before step-over and
resume. Patches were script-applied while WebStorm was open; manual
editor typing is not claimed. The checklist below is for Ilham's own
WebStorm and is not ticked for him.

Facts that never change:
- Junie built the early versions (v7.4 up to rev13). Its AI quota ran
  out on **5 December 2026** and was never topped up.
- Revisions after that were built **without Junie** (direct edits,
  Claude, the AI bot inside Bash.tv, Muse), directed and
  playtested by Ilham. WebStorm inspection/verification began later
  (from rev129), and the WebStorm GUI was opened live and
  activated on the rev197 code for the workflow proof. Ilham is
  the director and final playtester throughout.
- The final game updates of 28 December 2026 (`fc38052`, `37c7a35`)
  were written and tested by the AI bot inside Bash.tv, then applied
  and pushed by Ilham from Termux on Android. They are not WebStorm
  or Junie work.
- Shared run configurations are committed in `.run/`:
  **Serve locally**, **All tests** (`npm test` equivalent),
  **Overlap audit**, **Playtest log test**.

## Proven in WebStorm (agent machine, Ilham's licence)

- [x] WebStorm opened on this repo with the shared `.run/`
      configurations; editor inspection of the rev201 code.
- [x] CSV/leaderboard probe run in the WebStorm terminal: 10/10
      ([tests/evidence/csvfix2-probe.mjs](../tests/evidence/csvfix2-probe.mjs),
      re-run 26 December 2026: 10/10).
- [x] Debugger breakpoint stopped in
      [tests/evidence/debug-probe.mjs](../tests/evidence/debug-probe.mjs)
      with Variables inspected (rows, totalWins, event, leaderboard),
      then step-over and resume, exit 0. The probe itself prints
      `DEBUG rows=3 totalWins=6 event=BOOTH` and
      `DEBUG leaderboard=PL1:5,AAA:1,ZZZ:0`.
- [x] Extra rev201 checks re-run 26 December 2026:
      [evidence/supplement.mjs](../tests/evidence/supplement.mjs) 35/35 and
      [evidence/event-probe.mjs](../tests/evidence/event-probe.mjs) 20/20.

## Still for Ilham in his own WebStorm

- [ ] Run **All tests** from WebStorm; screenshot the console showing
      `6 passed, 0 failed`.
- [ ] Run **Serve locally**, open the booth URL from the WebStorm
      browser preview; screenshot Booth Clean.
- [ ] WebStorm code inspection on `index.html` scripts: pick 1-2 real
      findings, fix them, screenshot before/after.
- [ ] WebStorm debugger: breakpoint in the CALL resolve function
      (`endCall`), play one round, screenshot the variables pane.
- [ ] WebStorm Git log/diff on one rev191-rev193 commit; screenshot.
- [ ] Operator panel PLAYTEST LOG after real matches; screenshot the
      stats line (anonymous, no names).

## What is already proven without WebStorm

- Rev201 headless evidence is recorded in
  [TESTING.md](TESTING.md): rev201 package suite 6 passed with 1,426 layout
  checks, [CSV probe](../tests/evidence/csvfix2-probe.mjs) 10/10,
  [extra rev201 checks](../tests/evidence/supplement.mjs) 35/35,
  [event-default probe](../tests/evidence/event-probe.mjs)
  20/20, card QR decode 12/12. Older rev197/rev198 figures below in
  the historical record keep their original basis labels.
- CI workflow `.github/workflows/test.yml` is green:
  [run 51923733944](https://github.com/ilhambuilds/hype-call/actions/runs/51923733944) passed `npm test` on commit `f37f9fe`;
  the README badge is active.
