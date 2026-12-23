# HYPE CALL

**Read your rival, then prove it on the beat — a two-player rhythm duel
built for a Cloud9 event booth line.**

Current live build: **v9.4.16 rev199** (23 December 2026,
version meta `9.4.16-rev199`). Build history, hashes and sizes live
only in [CHANGELOG.md](CHANGELOG.md). Rev199 shrinks the booth
challenge panel in landscape and portrait so it no longer covers
QUICK DUEL, moves FOXY's bubble below FOXY in portrait, removes
duplicate yellow CALL labels, puts SONG/TWIST ready text and the
HYPE BURST label on dark backgrounds below the white text, and
hides the arena pill in portrait. Rev198 made Circle Drop
keyboard-readable: big white key letters inside the falling notes,
the target rings, the GET READY preview and the bottom pads
(P1 A S D F, P2 H J K L), always shown even after a pad click.
What rev191–rev197 added on
top of rev190: console-clean on public hosts (rev191), Booth Clean
readable booth attract layout, default ON in `?booth=1` with an
operator toggle (rev192), an anonymous playtest log in the operator
panel plus one-command `npm test` and shared JetBrains run configs
(rev193), KOTH phone fixes (champion banner/queue overlap,
defending-champion FOXY dubbing, winner always on the end
leaderboard, FOXY whole on the end screen) and weak-phone
performance (rev194), decorative/UI particles removed on every
device and mode while lamp objects, stage beams, crowd, flags and
held lightsticks remain (rev195), FOXY's hype-burst voice on one
channel only so it never doubles over itself (rev196), and the
Cloud9 center emblem visible again in gameplay and portrait
(rev197).

Trailer and AI Workflow Story cuts are the rev198 cuts, public on
YouTube (uploaded 21 December 2026): trailer https://youtu.be/-uYeI4u4TUc and workflow
https://youtu.be/l0BEaqWGHXU. They show the rev198 Circle Drop
key letters; the live game is rev199 (panel/bubble/HYPE BURST
label fixes only, gameplay unchanged). The old rev197 cuts are superseded.

Built solo for **Cloud9 x JetBrains: Sky's The Limit Hackathon 2026 —
Category 3, Event Mini Game**. Two attendees face off on one screen:
first they CALL rock-paper-scissors mind games, then they BEAT the
rhythm to prove it, while an 8-player King of the Hill queue keeps the
line moving and the crowd cheering. A full match lasts about
60–100 seconds and resets cleanly for the next pair.

## Play and watch

- Play: https://ilhambuilds.github.io/hype-call/
- Booth mode (1-tap QUICK DUEL): https://ilhambuilds.github.io/hype-call/?booth=1
- Second-monitor leaderboard: https://ilhambuilds.github.io/hype-call/?board=1
- Operator panel: open booth mode, tap the top-left corner 5 times
- Trailer (HD, public, **rev198**): https://youtu.be/-uYeI4u4TUc
- AI Workflow Story (HD, public, **rev198**): https://youtu.be/l0BEaqWGHXU
- Devpost: https://devpost.com/software/hype-call

No install, no account, no download. Once loaded, the game plays
offline from one self-contained HTML file plus a service worker.

![Booth attract screen with 1-tap QUICK DUEL](docs/screenshots/booth-attract.webp)

| ![CALL phase](docs/screenshots/call.webp) | ![BEAT phase](docs/screenshots/beat.webp) | ![Leaderboard board](docs/screenshots/board.webp) |
|---|---|---|
| CALL phase | BEAT phase | Second-monitor board |

![Circle Drop beat style](docs/screenshots/circle.webp)

Screenshots are real headless captures of rev198 (1280x720, booth
mode), labelled rev198; rev199 only shrinks/moves panel, bubble
and label elements. The board shot uses seeded local leaderboard
data for display.

## How to play

1. Tap PLAY and enter 3-letter arcade initials.
2. **CALL (5 seconds):** a situation card and scout report appear.
   Each coach secretly picks a call — **RUSH** beats **FAKE**,
   **FAKE** beats **HOLD**, **HOLD** beats **RUSH**. Winning the call
   earns hype, a wider timing window and golden notes.
3. **BEAT:** tap the pads exactly on the yellow line. Three beat
   styles — Classic Tap, Arrow Dance and Circle Drop (the last two
   are PC / booth-monitor only; phones always play Classic Tap) — at
   100 / 120 / 140 BPM, with a faster sudden death at 2–2.
4. First to 3 rounds becomes Coach of the Booth and defends the
   King of the Hill queue.

## Why it works at a booth

- **One screen, two players, zero setup.** Keyboard, touch and
  gamepad input; a solo CPU mode keeps the attract screen alive.
- **The line is the game.** An 8-player KOTH queue with champion
  streaks, a second-monitor leaderboard board, and a QR coach card
  each player can scan and keep.
- **Operator-ready.** A hidden operator panel controls mode, Booth
  Clean layout, beat style, theme, queue removal and champion
  rotation limits; visitor
  settings stay locked and session-only, and idle booths return to
  attract without losing leaderboard data.
- **Content that rotates:** 26 arena themes, 25 synthesized chiptune
  songs, 56 situation cards, and FOXY, the mascot who coaches,
  celebrates and motivates the loser to run it back.
- **Accessible by default:** colorblind and reduce-motion options,
  performance modes for weak phones, and readable portrait and
  landscape layouts.

## Proof

One command runs the current checks in headless Chromium:

```sh
npm install && npx playwright install chromium
npm test            # 6 suites: console-clean, playtest-log, koth-end,
                    # particles-removed, fox-burst-single-voice,
                    # audit-overlap (1438 checks, 0 failures)
npm run test:quick  # the same minus audit-overlap: 5 suites
```

Verified on rev198: `npm run test:quick` = 5 passed, 0 failed
(21 December 2026); the `audit-overlap` 1438-check run was on the
rev197 basis (20 December 2026),
0 failures. The CI workflow file (`.github/workflows/test.yml`)
is prepared locally and would run the same `npm test` on push,
but it has **not reached GitHub main yet** (the push token has no
`workflow` scope), so GitHub Actions has not run it and the badge
below is **not active yet**; it activates once the workflow file
is pushed with a token that has workflow scope:
![tests](https://github.com/ilhambuilds/hype-call/actions/workflows/test.yml/badge.svg)

Human playtest proof: Ilham personally playtested HYPE CALL on his
Infinix phone and at a PC cafe, and reported
on 22 December 2026 that both felt safe and smooth enough in his own
hands. No FPS figure or session duration is claimed from that report.

The operator panel also keeps an anonymous playtest log (one row per
match, no names, CSV export) so real booth sessions produce real
numbers. Details: [docs/TESTING.md](docs/TESTING.md),
[tests/README.md](tests/README.md), people-playtest template:
[docs/playtest/PLAYTEST-PEOPLE.md](docs/playtest/PLAYTEST-PEOPLE.md).

## Built with JetBrains

No single tool built everything, and the split is kept honest:

- **JetBrains Junie** built the early versions (v7.4 up to rev13)
  from written briefs; its AI quota ran out on 5 December 2026 and
  was never topped up, so **no Junie build is claimed after rev13**.
  Briefs, logs and verification evidence live in `.junie/`.
- **JetBrains WebStorm** has been used since rev129 for code
  inspection, refactor fixes and verification, with shared run
  configurations committed in `.run/` (Serve locally, All tests,
  Overlap audit, Playtest log test); the WebStorm GUI has been
  opened live and activated on the rev197 code for the workflow
  proof footage. WebStorm is inspection/verification evidence, not
  a claim that it authored the later revisions.
- **The AI bot inside Bash.tv** polished Ilham's rev188 basis
  through rev189b–rev189f (doodle crowd, splash FOXY, smooth
  Classic notes).
- **Claude** built the v1–v7.3 core loop and later reviewed and
  polished specific layers from written briefs, verified before
  merging.
- **Muse** (Ilham's personal agent AI) directed the verification
  loop, built the post-quota revisions directly with Ilham's
  approval, and re-verifies everything in headless Chromium before
  anything ships.
- **Ilham** is the director and final playtester: design calls,
  playtests on his Infinix phone and at a PC cafe, and the
  ship/no-ship verdict are his.

The honest full story: [docs/WORKFLOW.md](docs/WORKFLOW.md);
checkable proof list and shared WebStorm run configs (`.run/`):
[docs/JETBRAINS_WORKFLOW.md](docs/JETBRAINS_WORKFLOW.md). Design decisions:
[docs/DESIGN.md](docs/DESIGN.md).

## Honest limits

- Playtesting so far is solo (headless checks plus Ilham's own
  Infinix phone and PC cafe playtests); a session with other
  people at a real booth has not happened yet.
- A real QR camera scan, two phones on one hotspot, a real booth
  monitor, a physical gamepad and a long booth soak are still
  unproven.
- The QR coach card is a souvenir, not a signed credential.

## Originality, credits, license

All art, cards, themes, crowd and match music are original or
synthesized in code. Two third-party assets ship with open licenses
(a CC0 menu track and the Press Start 2P font): see
[CREDITS.md](CREDITS.md). Licensed under the MIT License: see [LICENSE](LICENSE).

## Repository map

- `index.html`, `card.html`, `sw.js`, `manifest.webmanifest` — the game
- `docs/` — testing, workflow, design, playtest, screenshots
- `tests/` — current checks; historical probes in `tests/archive/`
- `CHANGELOG.md` — every revision, newest first
- `.junie/` — Junie briefs, logs and verification evidence
- `docs/archive/` — retired checklist and the archived-screenshot index
- `assets/`, `tools/` — original menu track and its embed tool

Older screenshots were packed for a GitHub Release instead of
bloating the repo; see
[docs/archive/SHOTS_ARCHIVE.md](docs/archive/SHOTS_ARCHIVE.md).
