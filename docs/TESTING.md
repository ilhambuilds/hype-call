# Testing

```sh
npm install && npx playwright install chromium
npm test                # all 7 suites
npm run test:mutation   # proves the leaderboard check catches a real bug
```

## Latest result: 31 December 2026

Run on the final build in headless Chromium.

| Check | Result |
|---|---|
| `npm test` | 7 suites passed, 0 failed |
| Layout check inside it | 1,314 checks, 0 failures |
| [Extra checks](../tests/evidence/supplement.mjs): booth, songs, voices, end screens | 34 of 34 |

GitHub runs `npm test` too. See the
[Actions page](https://github.com/ilhambuilds/hype-call/actions/workflows/test.yml).

## Earlier rev201 results: 26-27 December 2026

| Check | Result |
|---|---|
| [Leaderboard and CSV](../tests/evidence/csvfix2-probe.mjs) | 10 of 10 |
| [Mutation check](../tests/evidence/mutation-check.mjs) | Broken copy 8 of 10, so the bug is caught |
| [Booth event name](../tests/evidence/event-probe.mjs) | 20 of 20 |
| [Playing with no internet](../tests/offline-slow-network.mjs) after one visit | Passed, also part of `npm test` |

## Balance

In simulation, the CALL winner takes about 70-75% of rounds. Before rev201 it was about 94%. These are simulated
players, not people.

## Not tested yet

- A match between two real people, or a real booth queue.
- Physical gamepads. Only simulated input was used.
- Scanning the QR card with a phone camera, a second monitor, and two linked phones.
- Slow computers were simulated. The lighter picture still needs a real old laptop.

Ilham has played on his own Android phone and on an internet cafe PC: [playtest record](PLAYTEST.md).
Older results are in the [testing archive](archive/TESTING-HISTORY.md).
