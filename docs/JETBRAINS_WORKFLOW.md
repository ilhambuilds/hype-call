# JetBrains workflow proof — HYPE CALL

Honest history lives in [WORKFLOW.md](WORKFLOW.md). This file is the
concrete, checkable proof list for the current live build
**v9.4.15 rev198** (21 December 2026). The checklist below is for
Ilham's own WebStorm; nothing in it is claimed done until Ilham
runs it and ticks it with a screenshot. Separately, the WebStorm
GUI has been opened live and activated on the rev197 code on the
agent machine for the workflow proof footage (inspection from
rev129 is the older IDE evidence); that does not tick Ilham's
checklist for him.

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

- `npm test` runs 6 suites; on rev198 `npm run test:quick` =
  5 passed, 0 failed (21 December 2026); `audit-overlap` =
  1438 checks, 0 failures on the rev197 basis (see
  [../tests/README.md](../tests/README.md)).
- CI workflow `.github/workflows/test.yml` is prepared locally and
  would run the same suite on push, but it has not reached GitHub
  main yet (push token has no `workflow` scope), so GitHub Actions
  has not run it and the README badge is not active yet.
