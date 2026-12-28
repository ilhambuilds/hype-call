# HYPE CALL

[![HYPE CALL tests](https://github.com/ilhambuilds/hype-call/actions/workflows/test.yml/badge.svg)](https://github.com/ilhambuilds/hype-call/actions/workflows/test.yml)

**Read your rival. Then beat them on the beat.**

Two people, one screen, about a minute and a half. First you try to outsmart
each other. Then you have to prove it in rhythm, with a crowd watching.

The full game runs in the browser. No install, no account, no IDE needed.
After one visit, it also plays with no internet.

[**Play now**](https://ilhambuilds.github.io/hype-call/) ·
[Booth mode](https://ilhambuilds.github.io/hype-call/?booth=1) ·
[Second-monitor board](https://ilhambuilds.github.io/hype-call/?board=1) ·
[Coach card](https://ilhambuilds.github.io/hype-call/card.html?demo=1&tier=legend) ·
[Trailer](https://youtu.be/NYo9Ks-aLLQ) ·
[AI workflow video](https://youtu.be/9TYFr5G0Dgc) ·
[Devpost](https://devpost.com/software/hype-call)

Current live build: **v9.4.18 rev201** (last updated 28 December 2026, version meta
`9.4.18-rev201`, service-worker cache rev201-sw2).

![Booth attract screen](docs/screenshots/booth-attract-rev201.svg)

Built solo by Ilham for **Cloud9 x JetBrains: Sky's The Limit 2026,
Category 3: Event Mini Game**.

## How to play

1. **CALL.** Secretly pick one. RUSH beats FAKE, FAKE beats HOLD, HOLD beats RUSH.
   Both picks stay locked through the countdown and open right before the BEAT.
2. **BEAT.** Tap when the notes reach the yellow line.
3. **Most hype wins the round.** First to 3 wins (first to 2 in QUICK DUEL).

Winning the CALL gives you a head start and easier timing. It does not win the
round for you. From round 2, one TWIST changes each round.

| ![CALL](docs/screenshots/call-rev201.svg) | ![BEAT](docs/screenshots/beat-rev201.svg) |
|---|---|
| CALL: read your rival | BEAT: prove it |

Screenshots above are from the live rev201 build. More rev201 screens:
[board](docs/screenshots/board-rev201.svg) and
[circle](docs/screenshots/circle-rev201.svg).

## Why it is fun

- **Simultaneous duel, not turns.** Both coaches play the same screen at the
  same time, so every round is a face-to-face moment a queue can watch.
- **You play the person, not only the screen.** CALL picks stay hidden until
  REVEAL, so bluffing and reading your rival matter before a single note.
- **A bad read is not the end.** Better rhythm in BEAT can still take the
  round, which keeps both players in it until the last note.
- **Spectators understand it in seconds.** Rock-paper-scissors, then hit the
  line, with FOXY and a costumed mascot crowd reacting around the arena.
- **The winner stays on.** King of the Hill turns the queue into challengers:
  beat the champion, take the hill, defend it against the next person.
- **Three ways to beat.** Classic Tap, Arrow Dance and Circle Drop at
  100 / 120 / 140 BPM, 26 themes, and synthesized chiptune match music that
  relays without repeating back to back.

## What changed in rev201

- **Simultaneous CALL + BEAT, rebalanced.** Both picks lock, countdown,
  REVEAL, then BEAT. The CALL winner's bonus dropped from +400 to +200 hype
  with a smaller timing edge and equal notes for both players, so rhythm
  decides more. In simulation the CALL winner's round win rate fell from
  about 94% to about 70-75% (simulation, not real players).
- **Simple rules by default.** Round 1 is CALL + BEAT only, one TWIST per
  round from round 2. Wild card, jackpot, mystery round and the FOXY
  challenge moved to PARTY RULES, off by default.
- **Mascot crowd.** Five full costumes per theme (130 total) and mascot
  costumes worn by about half the crowd, dancing in the stands. Notes follow
  the theme, hit notes burst into square pixels on the line, and floating background objects
  fade during play so the lanes stay readable. Flags and logos are never
  covered by panels, crowd or particles.
- **FOXY.** The orange fox coach reacts through the match; her retired
  "hear that roar" line was removed from the game on 26 December 2026 and
  cannot trigger from any path.
- **Booth operation.** One-tap QUICK DUEL (`?booth=1`), operator panel with
  OPENING CHECK and VOLUME, abandoned matches warn then return to attract,
  a frozen-screen guard reloads booth mode after 10 seconds without frames,
  and the idle "STILL THERE?" countdown is booth-only so standard Game Over
  stays readable for QR and leaderboard. The booth EVENT NAME defaults to
  **Cloud9xJetbrains** when left blank; a custom name is respected and
  never overwritten.
- **Leaderboard and CSV.** Human winners, including PL1 and wins against the
  CPU, enter the leaderboard; CPU and demo matches do not. Booth CSV export
  uses one consistent event name, active match duration and `+07:00`
  timestamps.
- **Clean arena poster.** The Game Over poster shows the trophy, name, stats
  and QR with no crowd inside the poster.
- **6-tier coach card.** Rookie, Tactical, Clutch, Champion, Streak and
  Legend cards in bronze, silver, copper, gold, bright gold and full holo
  rainbow, with a still posed mascot crowd, FOXY, a big photo frame (take a
  photo first, then print), big player stats, Cloud9 x JetBrains logos,
  BOOTH EDITION and "Cloud9xJetbrains 2026". Pixel font only, no
  particles. Print layout is checked at A4 and ISO A6 (close to ID-card
  size) so stats and footer are not cut off.
- **Smaller, and booth-offline after one visit.** Synthesized chiptunes
  replaced the MP3s (about 10 MB down to about 4.8 MB). After one visit, the
  booth PC can reopen and play Hype Call with no internet. If the Wi-Fi is
  connected but stalled, the saved copy opens in a few seconds instead of
  waiting on the network. Both cases are covered by a test in this repo
  (`tests/offline-slow-network.mjs`, run by `npm test`). Boundary: the first
  visit needs internet, and a visitor phone scanning the coach-card QR still
  needs internet for its own first load.

## For the judges

### Technological implementation

- **Junie** built the early versions, v7.4 to rev13 (v8.6 was built by Claude). Briefs and logs are in
  [`.junie/`](.junie/). Its quota ended on 5 December 2026, and no later
  revision is credited to Junie.
- **WebStorm** is genuinely used for inspection, tests and debugging: the
  rev201 CSV/leaderboard fix was verified in the WebStorm terminal, and a
  breakpoint session stopped in [`tests/evidence/debug-probe.mjs`](tests/evidence/debug-probe.mjs) with Variables inspected
  (rows, totalWins, event, leaderboard) before step-over and resume. A
  mutation check on a throwaway copy proved the CSV probe catches the PL1
  leaderboard bug (mutant 8/10, original 10/10). Reproduce it with `npm run test:mutation`. Screenshot:
  [WebStorm breakpoint Variables](docs/jetbrains/webstorm-breakpoint-variables.svg).
  Run configurations are in
  [`.run/`](.run/).
- The game is one HTML file using Canvas 2D and WebAudio, with synthesized
  match music. After one visit, the booth PC can reopen and play with no
  internet, and a stalled Wi-Fi connection falls back to the saved copy in
  a few seconds; both cases are covered by `tests/offline-slow-network.mjs`.
- The final updates of 28 December 2026 were directed and playtested by Ilham on an Android phone, written and tested
  by an AI bot, then applied and pushed by Ilham from Termux.
- Evidence: [JetBrains workflow](docs/JETBRAINS_WORKFLOW.md) ·
  [full AI workflow](docs/WORKFLOW.md) · [Testing](docs/TESTING.md)

### Design

- One tap starts QUICK DUEL. No account, install or pairing.
- Keyboard, touch and gamepad controls; phone, tablet and monitor layouts.
  On phones, Arrow Dance and Circle Drop are for one player vs CPU, with a wide
  player lane. Two players on one phone play Classic Tap; use a PC for the others.
- Colorblind and reduced-motion options.
- Reasons and trade-offs: [Design decisions](docs/DESIGN.md)

### Potential impact

- An 8-player King of the Hill queue keeps the line moving.
- A [second-monitor leaderboard](https://ilhambuilds.github.io/hype-call/?board=1)
  gives the crowd something to follow.
- Winners take home a QR coach card they can photograph and print.
- Staff get an operator panel, CSV export and self-resetting abandoned
  matches.

### Quality of the idea

A mind game and a rhythm game that need each other. We measured the balance:
with two equally skilled simulated players, the CALL winner used to take about
94% of rounds. After the rev201 rebalance it is about 70-75%.

### Presentation

The [trailer](https://youtu.be/NYo9Ks-aLLQ) shows **rev201** (scripted demo,
not real players). The [AI workflow video](https://youtu.be/9TYFr5G0Dgc) is the
current rev201 workflow cut.

## Run and test

```sh
npm install && npx playwright install chromium
npm run serve    # local server on 127.0.0.1:8765
npm test         # browser suites
```

Rev201 evidence (headless, labelled by basis in
[docs/TESTING.md](docs/TESTING.md)): the rev201 package suite passed 6 suites
with 1,426 layout checks; the [CSV/leaderboard probe](tests/evidence/csvfix2-probe.mjs) passed 10/10, the
[extra rev201 checks](tests/evidence/supplement.mjs) 35/35, the booth
[event-default probe](tests/evidence/event-probe.mjs) 20/20, and the 6-tier card checks
passed portrait and landscape with QR decode 12/12. GitHub Actions CI is
green: [run 51923733944](https://github.com/ilhambuilds/hype-call/actions/runs/51923733944) passed `npm test` (6 suites) on commit
`f37f9fe` (26 December 2026). Newer runs are on the
[Actions page](https://github.com/ilhambuilds/hype-call/actions/workflows/test.yml).

## Honest limits

- Only Ilham has playtested so far, on his phone and at a PC cafe. No session
  with other people has been recorded.
- Builder test, 27 December 2026: the game runs smoothly on PC. On one Android
  phone in airplane mode, a full match played to a winner, with some lag while
  the phone was low on memory.
- The balance figures come from a simulation, not real players.
- QR scanning with a real camera, physical gamepads, phone-versus-phone
  play, a physical second monitor and a real booth soak are not verified yet.
- Headless test evidence is not a physical-booth claim.

## Who did what

Ilham directs the game, makes the design calls and decides what ships. AI tools
wrote much of the code: Junie (v7.4 to rev13), Claude (the first core loop,
v8.6, the rev113-rev114 arena effects and later reviews), Muse (post-quota revisions; Ilham's own AI agent, called "Max"
in older records and now "Joyyi") and the AI bot inside Bash.tv
(rev189 polish and rev201). The full record is in [WORKFLOW.md](docs/WORKFLOW.md).

## More

[Changelog](CHANGELOG.md) · [Testing](docs/TESTING.md) ·
[Playtest template](docs/playtest/PLAYTEST-PEOPLE.md) ·
[Credits](CREDITS.md) · [MIT License](LICENSE)
