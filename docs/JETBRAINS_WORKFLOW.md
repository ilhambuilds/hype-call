# JetBrains workflow

What JetBrains tools did in Hype Call, and where to check it.

## Junie: v7.4 to rev13

Junie worked from written briefs. Each brief says what to build, what not to touch and what counts as done.

- Briefs and build reports: [`.junie/briefs/`](../.junie/briefs/)
- Check scripts: [`.junie/verify/`](../.junie/verify/)
- Run logs: the `.log` files in [`.junie/`](../.junie/)

**Started with Junie, still in the game today:** King of the Hill, Hype Burst, instant rematch, the light mode for slow
phones, and FOXY talking with a moving mouth. All of them were changed further after Junie.

**No longer in the game:** Junie's code-drawn FOXY (v8.3 and v8.4). Ilham replaced it in v8.9.3 with new artwork made by his AI agent, Joyyi.

v8.6 was built by Claude. Junie's quota ended on 5 December 2026, and nothing later is credited to it.

## WebStorm: inspect, test, debug

**Inspection, 12 December.** Findings fixed in rev129,
[commit 119c6b0](https://github.com/ilhambuilds/hype-call/commit/119c6b0):

| Finding | Fix |
|---|---|
| A font shorthand the browser ignored, in 4 places | Valid style, so the size now applies |
| Variables leaking out of the leaderboard function | Declared properly |
| Deprecated `escape` / `unescape` in the QR code | `TextEncoder` / `TextDecoder`, old QR codes still read |

The eight fixed warning types were checked again and went to zero. Style-only warnings were left alone.

**Tests, 26-27 December.** Run inside WebStorm:

- [Leaderboard and CSV check](../tests/evidence/csvfix2-probe.mjs): 10 of 10.
- [Mutation check](../tests/evidence/mutation-check.mjs): a copy with an old bug put back scored 8 of 10, so the check
  catches it. Run it with `npm run test:mutation`.

**Debugging, 26 December.** The code was paused at a breakpoint in
[debug-probe.mjs](../tests/evidence/debug-probe.mjs) and its values were read:
[screenshot](jetbrains/webstorm-breakpoint-variables.svg).

**Shared setup.** Run configurations are in [`.run/`](../.run/): Serve locally, All tests, Overlap audit and Playtest
log test.

## Limits

- These WebStorm sessions ran on the machine of Ilham's AI agent, with Ilham's licence.
- Code changes were applied by script. Typing in the editor is not claimed.
- The final updates of 28 December to 1 January were not made in WebStorm or with Junie.

Full history: [workflow archive](archive/WORKFLOW-HISTORY.md).
