# JetBrains workflow proof — HYPE CALL

Honest history lives in [WORKFLOW.md](WORKFLOW.md). This file is the
concrete, checkable proof list. Nothing here is claimed done until
Ilham runs it in WebStorm and ticks it with a screenshot.

Facts that never change:
- Junie built the early versions (v7.4 up to rev13). Its AI quota ran
  out on **5 December 2026** and was never topped up.
- Revisions after that were built **without Junie** (direct edits,
  Claude, the AI bot inside Bash.tv, Muse), directed and
  playtested by Ilham. WebStorm inspection/verification began later
  (from rev129).
- Shared run configurations are committed in `.run/`:
  **Serve locally**, **All tests** (`npm test` equivalent),
  **Overlap audit**, **Playtest log test**.

## Checklist for Ilham (run in WebStorm, screenshot each)

- [ ] Open this repo in WebStorm; the four `.run/` configurations
      appear in the run dropdown. Screenshot the dropdown.
- [ ] Run **All tests** from WebStorm; screenshot the console showing
      `3 passed, 0 failed` (console-clean, playtest-log,
      audit-overlap 680 checks).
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

- `npm test` from a clean checkout: 3 suites pass (see
  [../tests/README.md](../tests/README.md)).
- CI workflow `.github/workflows/test.yml` runs the same suite on
  push (badge activates once this candidate is pushed).
