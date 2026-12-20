# HYPE CALL

**Read your rival, then prove it on the beat — a two-player rhythm duel
built for a Cloud9 event booth line.**

Current live build: **v9.4.7 rev190** (19 December 2026). Build history,
hashes and sizes live only in [CHANGELOG.md](CHANGELOG.md).
Local candidate (not pushed, awaiting approval): **rev197** —
rev191 console-clean + rev192 Booth Clean (readable booth attract
layout, default ON in `?booth=1`, operator toggle) + anonymous
playtest log in the operator panel + one-command `npm test` with CI
+ KOTH phone fixes (champion banner/queue overlap, defending-champion
FOXY dubbing, winner always on the end leaderboard, FOXY on the end
screen) and weak-phone performance (static reduce-motion background,
30 fps attract/end draw cap, bubble layout cache) +
decorative/UI particles removed on every device and mode (splash,
title/lane/pop/crowd doodles, confetti, gold rain, ambient theme
dust, particle rings, tap ripple), while lamp objects, stage beams,
crowd, flags and held lightsticks remain +
FOXY hype-burst voice on one channel only (burst interrupts the
current line, never doubles over it) + Cloud9 center emblem visible
again in gameplay and portrait (it was hidden under the SHARED HYPE
pill, clouds and lane panels).
See the Unreleased entry in [CHANGELOG.md](CHANGELOG.md).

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
- Trailer (HD, public): https://youtu.be/fT1UCJBCwIM
- AI Workflow Story (HD, public): https://youtu.be/mPN0CvgLuqQ
- Devpost: https://devpost.com/software/hype-call

No install, no account, no download. Once loaded, the game plays
offline from one self-contained HTML file plus a service worker.

![Booth attract screen with 1-tap QUICK DUEL](docs/screenshots/booth-attract.webp)

| ![CALL phase](docs/screenshots/call.webp) | ![BEAT phase](docs/screenshots/beat.webp) | ![Leaderboard board](docs/screenshots/board.webp) |
|---|---|---|
| CALL phase | BEAT phase | Second-monitor board |

![Circle Drop beat style](docs/screenshots/circle.webp)

![Gameplay](docs/gameplay.gif)

Screenshots are real headless captures (1280x720, booth mode); the
board shot uses seeded local leaderboard data for display.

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
npm test   # console-clean + playtest-log + audit-overlap (680 checks)
```

CI (`.github/workflows/test.yml`) runs the same suite on push; the
badge activates once this candidate is pushed:
![tests](https://github.com/ilhambuilds/hype-call/actions/workflows/test.yml/badge.svg)

The operator panel also keeps an anonymous playtest log (one row per
match, no names, CSV export) so real booth sessions produce real
numbers. Details: [docs/TESTING.md](docs/TESTING.md),
[tests/README.md](tests/README.md), people-playtest template:
[docs/playtest/PLAYTEST-PEOPLE.md](docs/playtest/PLAYTEST-PEOPLE.md).

## Built with JetBrains

Junie built the early versions until its quota ran out on
5 December 2026; WebStorm was used for inspection, refactoring and
verification from then on, alongside the AI bot inside Bash.tv,
Claude and Muse, all directed and playtested by Ilham. The honest
full story: [docs/WORKFLOW.md](docs/WORKFLOW.md); checkable proof
list and shared WebStorm run configs (`.run/`):
[docs/JETBRAINS_WORKFLOW.md](docs/JETBRAINS_WORKFLOW.md). Design decisions:
[docs/DESIGN.md](docs/DESIGN.md).

## Honest limits

- Playtesting so far is headless and solo; a session with other
  people at a real booth has not happened yet.
- Physical Infinix lag feel, a real QR camera scan, two phones on
  one hotspot, a real booth monitor and a physical gamepad are
  still unproven.
- The QR coach card is a souvenir, not a signed credential.

## Originality, credits, license

All art, cards, themes, crowd and match music are original or
synthesized in code. Two third-party assets ship with open licenses
(a CC0 menu track and the Press Start 2P font): see
[CREDITS.md](CREDITS.md). Licensed under [LICENSE](LICENSE).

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
