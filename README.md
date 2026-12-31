# HYPE CALL

[![HYPE CALL tests](https://github.com/ilhambuilds/hype-call/actions/workflows/test.yml/badge.svg)](https://github.com/ilhambuilds/hype-call/actions/workflows/test.yml)

**Read your rival. Then beat them on the beat.**

Two people, one screen, about a minute and a half. First you try to outsmart each other. Then you have to prove it in
rhythm, with a crowd watching.

[**Play now**](https://ilhambuilds.github.io/hype-call/) ·
[Booth mode](https://ilhambuilds.github.io/hype-call/?booth=1) ·
[Second-monitor board](https://ilhambuilds.github.io/hype-call/?board=1) ·
[Coach card](https://ilhambuilds.github.io/hype-call/card.html?demo=1&tier=legend) ·
[Trailer](https://youtu.be/NYo9Ks-aLLQ) ·
[AI workflow video](https://youtu.be/9TYFr5G0Dgc) ·
[Devpost](https://devpost.com/software/hype-call)

No install, no account. After one visit, it also plays with no internet.

![Booth start screen](docs/screenshots/booth-attract-latest.jpg)

Built solo by Ilham for **Cloud9 x JetBrains: Sky's The Limit 2026, Category 3: Event Mini Game**.

## How to play

1. **CALL.** Secretly pick one. RUSH beats FAKE, FAKE beats HOLD, HOLD beats RUSH.
2. **BEAT.** Hit the notes in time with the song.
3. **Most hype wins the round.** First to 3 wins, or first to 2 in QUICK DUEL.

Winning the CALL gives you a head start and easier timing. It does not win the round for you.

| ![CALL](docs/screenshots/call-latest.jpg) | ![BEAT](docs/screenshots/beat-latest.jpg) |
|---|---|
| CALL: read your rival | BEAT: prove it |

## Why it works at a booth

- **You play the person, not only the screen.** Both picks stay hidden until the reveal, so bluffing matters.
- **A bad read is not the end.** Better rhythm can still take the round.
- **People watching get it fast.** It is rock-paper-scissors, then rhythm, with FOXY and a costumed crowd reacting.
- **The winner stays on.** King of the Hill turns the queue into challengers, up to 8 players.
- **Winners take something home.** A QR coach card they can save and print, in six tiers.
- **Staff stay in control.** One-tap QUICK DUEL, an operator panel, CSV export, and matches that reset when players
  walk away.

There are three ways to play the beat (Classic Tap, [Arrow Dance and Circle Drop](docs/screenshots/circle-latest.jpg)),
three speeds, 26 themes and 25 songs made in code.

## For the judges

| Criterion | Where to look |
|---|---|
| **Technology and JetBrains** | Junie built v7.4 to rev13, except v8.6. WebStorm inspected, tested and debugged later versions. [JetBrains workflow](docs/JETBRAINS_WORKFLOW.md) |
| **Design** | Keyboard, touch and gamepad. Phones, laptops and big screens. Colour-blind and reduced-motion options. [Design decisions](docs/DESIGN.md) |
| **Impact** | Queue mode, [second-monitor board](https://ilhambuilds.github.io/hype-call/?board=1), coach cards and offline play after one visit |
| **Idea** | A mind game and a rhythm game that need each other. In simulation, the CALL winner takes about 70-75% of rounds, down from about 94% before rebalancing |
| **AI workflow story** | [What worked, what failed and what I rejected](AI_SHOWCASE.md) |

The game is one HTML file using Canvas 2D and WebAudio, with no game engine. It lowers its own picture quality on slow
devices, but never in the middle of BEAT.

## Run and test

```sh
npm install && npx playwright install chromium
npm run serve    # local server on 127.0.0.1:8765
npm test         # 7 browser suites
```

Results and what is still untested: [docs/TESTING.md](docs/TESTING.md).

## Honest limits

- Only Ilham has playtested so far, on his phone and at a PC cafe.
- Balance figures come from simulated players.
- Gamepads were tested with simulated input. A real booth queue, a second monitor and scanning the card with a phone
  camera are not tested yet.
- On phones, two players use Classic Tap. Arrow Dance and Circle Drop on phones are for one player vs CPU.

## Who did what

Ilham directs the game, makes the design calls, playtests and decides what ships. AI tools wrote much of the code:
Claude, JetBrains Junie, his own AI agent Joyyi and the AI bot inside Bash.tv. [The full split](docs/WORKFLOW.md).

[Changelog](CHANGELOG.md) · [Credits](CREDITS.md) · [MIT License](LICENSE)

## Trademarks and disclaimer

Hype Call is an independent entry for the Cloud9 x JetBrains: Sky's The Limit Hackathon 2026. It is not an official Cloud9 or JetBrains game, and neither company endorses it.

The Cloud9 name and logo are trademarks of Cloud9.

Copyright © 2026 JetBrains s.r.o. JetBrains and the JetBrains logo are trademarks of JetBrains s.r.o. https://www.jetbrains.com

WebStorm and Junie are named only to identify the tools used.
