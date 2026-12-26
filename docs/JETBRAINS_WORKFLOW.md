# JetBrains workflow proof — HYPE CALL

Honest history lives in [WORKFLOW.md](WORKFLOW.md). This file is the
concrete, checkable proof list for the current live build
**v9.4.18 rev201** (26 December 2026). Proven on the agent machine
with Ilham's licence (Ilham Only, valid to 31 January 2027): WebStorm
editor inspection, CSV tests in the WebStorm terminal (10/10), and a
breakpoint session stopped in `debug-probe.mjs` with Variables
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
- Shared run configurations are committed in `.run/`:
  **Serve locally**, **All tests** (`npm test` equivalent),
  **Overlap audit**, **Playtest log test**.

## Checklist for Ilham (run in WebStorm, screenshot each)

- [ ] Open this repo in WebStorm; the four `.run/` configurations
      appear in the run dropdown. Screenshot the dropdown.
- [ ] Run **All tests** from WebStorm; screenshot the console showing
      `6 passed, 0 failed` (console-clean, playtest-log, koth-end,
      particles-removed, fox-burst-single-voice, audit-overlap
      1438 checks).
- [ ] Run **Serve locally**, open `http://127.0.0.1:8765/?booth=1`
      from the WebStorm browser preview; screenshot Booth Clean.
- [ ] WebStorm code inspection on `index.html` scripts: pick 1–2 real
      findings, fix them, screenshot before/after. Record the finding
      names here: _not measured yet_
- [ ] WebStorm debugger: breakpoint in the CALL resolve function
      (`endCall`), play one round, screenshot the variables pane.
- [ ] WebStorm Git log/diff on one rev191–rev193 commit; screenshot.
- [ ] Operator panel → PLAYTEST LOG after real matches; screenshot
      the stats line (anonymous, no names).

## What is already proven without WebStorm

- Rev201 headless evidence is recorded in
  [TESTING.md](TESTING.md): rev201 package suite 6 passed with 1,426 layout
  checks, CSV probe 10/10, supplement 35/35, event-default probe
  20/20, card QR decode 12/12. Older rev197/rev198 figures below in
  the historical record keep their original basis labels.
- CI workflow `.github/workflows/test.yml` is added with rev201 so it
  runs against the new build; it is not claimed green until the first
  GitHub Actions run is seen green, and no CI badge is shown before
  that.
