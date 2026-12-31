# Workflow: who did what

The story is in [AI_SHOWCASE](../AI_SHOWCASE.md). This page is the short record behind it. Ilham is the only human on
the project. He directs, playtests and decides what ships. AI tools wrote much of the code.

## Tools and roles

| Tool | What it did | Evidence |
|---|---|---|
| Claude | v1 to v7.3, v8.6, the rev113-rev114 arena effects, reviews | Commits |
| **JetBrains Junie** | v7.4 to rev13, except v8.6 | [`.junie/`](../.junie/): 17 briefs, 3 build reports, run logs, check scripts |
| **JetBrains WebStorm** | Inspection, tests and debugging, from rev129 | [JetBrains workflow](JETBRAINS_WORKFLOW.md) |
| Joyyi, Ilham's own AI agent on Muse Spark 1.3 | Checked the Junie builds, made the current FOXY artwork, then built most revisions after rev13 | Commits, [test archive](../tests/archive/) |
| The AI bot inside Bash.tv | rev189 polish, rev201 and the final updates | [Changelog](../CHANGELOG.md) |

Joyyi is called "Max" or "Muse" in older records. It is the same AI agent, not a person.

## Timeline

| Date (2026) | What happened |
|---|---|
| 22-30 November | First versions, v1 to v7.3, with Claude |
| 1 December | Junie builds v7.4 to v8.4 in one day. FOXY is rejected once and redrawn |
| 5 December | Junie's quota runs out after rev13. No later work is credited to Junie |
| 12 December | WebStorm inspection. Its valid findings are fixed in rev129 |
| 20 December | rev197 is live, with one command that runs all tests |
| 26 December | rev201: rebalanced CALL, new coach card. The tests also run on GitHub |
| 28 December to 1 January | Final updates from Ilham's phone tests, written by the Bash.tv bot and pushed by Ilham from Termux |

## Seven milestones in the commits

From 30 November to 28 December 2026, the public history has 203 commits on 25 of 29 days.

| Date | Milestone | Commit |
|---|---|---|
| 30 November | First public version: the duel, 6 songs, sudden death | [v5](https://github.com/ilhambuilds/hype-call/commit/ff53175) |
| 1 December | King of the Hill and Hype Burst, built with Junie | [v7.8](https://github.com/ilhambuilds/hype-call/commit/8686630) |
| 1 December | FOXY rejected, then redrawn by Junie | [v8.3](https://github.com/ilhambuilds/hype-call/commit/ef89cd0), [v8.4](https://github.com/ilhambuilds/hype-call/commit/6153bae) |
| 12-15 December | WebStorm findings fixed, then Arrow Dance, gamepad and Circle Drop | [rev129](https://github.com/ilhambuilds/hype-call/commit/119c6b0), [rev135](https://github.com/ilhambuilds/hype-call/commit/151f4bf), [rev141](https://github.com/ilhambuilds/hype-call/commit/8bd78f9), [rev176](https://github.com/ilhambuilds/hype-call/commit/d084f7c) |
| 26 December | rev201: rebalanced CALL and the six-tier coach card | [rev201](https://github.com/ilhambuilds/hype-call/commit/08ac8dd) |
| 27-28 December | Slow Wi-Fi fix, sharper picture, calmer crowd | [a4593f4](https://github.com/ilhambuilds/hype-call/commit/a4593f4), [37c7a35](https://github.com/ilhambuilds/hype-call/commit/37c7a35) |
| 31 December | Final polish: new arena, COMIC theme, LED buttons, booth goal | [3e87ed3](https://github.com/ilhambuilds/hype-call/commit/3e87ed3) |

## Rules that stayed

- A report is a claim. A test result, a file or a screenshot is evidence.
- Ilham's own playtest decides, even when every test passes.
- Failed attempts stay in the history. The first GitHub test run failed, and it is still there.
- Simulated players are never presented as real players.

One example of the first rule: on 27 December, Joyyi reported a missing test at "line 80 to 82" of a file with 42
lines. The check already existed in [event-probe.mjs](../tests/evidence/event-probe.mjs), so the finding was rejected.

The complete day-by-day record is in the [workflow archive](archive/WORKFLOW-HISTORY.md).
