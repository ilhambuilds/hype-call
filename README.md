# HYPE CALL

**Two coaches. One beat. First to three rounds.**

HYPE CALL is a 2-player esports beat duel built for the event floor: two coaches
face off in short rounds of tactical calls and rhythm taps. A full match lasts
60–100 seconds, resets cleanly between players, and keeps a local leaderboard
for the booth.

Built for **Cloud9 x JetBrains: Sky's The Limit Hackathon 2026 — Category 3,
Event Mini Game**.

Play it here: https://ilhambuilds.github.io/hype-call/

## How to play

Each round has two phases:

1. **CALL phase (5 seconds).** A situation card appears with a scout report.
   Each coach picks one call:
   - **RUSH** beats **FAKE**
   - **FAKE** beats **HOLD**
   - **HOLD** beats **RUSH**
   - Winning the call gives **+200 hype** and a **30% wider timing window**
     for the beat phase.
2. **BEAT phase (10 seconds).** Notes travel down each coach's lane on a
   120 BPM synth track. Tap the beat button exactly on the line:
   - **Perfect (±45 ms): 100 hype** (60 ms with the call edge)
   - **Good (±90 ms): 50 hype** (120 ms with the call edge)
   - **Miss:** breaks your combo. Combos multiply hype (x1 / x2 / x3).

The hype meter decides the round. **First to win 3 rounds becomes Coach of
the Booth.** At 2-2 the final round is **SUDDEN DEATH** — a faster beat,
winner takes the match.

Before the match, enter 3-letter arcade initials at the name screen — the
top 10 coaches are saved on the local leaderboard, with per-round accuracy,
best combo and peak hype shown on the end screen.

## Features

- **6 synth tracks** (120 BPM, WebAudio, no audio files), rotating each round
  and selectable in the pause menu.
- **AI coach** with three difficulty levels — EASY (~50%), NORMAL (~70%),
  HARD (~90%). Playing alone? If Player 2 does not join within 10 seconds
  at the name screen, an AI coach jumps in automatically.
- **Crowd sound** that rises with the hype meter and erupts on Perfect
  streaks, plus a soft menu backsound.
- **36 situation cards** across 5 themes, pixel-art crowd, 10 arena themes.
- **Booth mode** (`?booth=1`): first to 2 rounds, auto-reset for the event
  floor. **Board mode** (`?board=1`): live Top 10 on a second monitor.

## Controls

| | Calls | Beat |
|---|---|---|
| Player 1 (cyan) | A / S / D | F |
| Player 2 (magenta) | J / K / L | H |

- Touch: on-screen buttons (calls on top, big beat button below).
- `Space` / `Enter`: start, skip, continue.
- `H`: how to play. `T`: change theme.
- Before the first match, a 4-tap calibration measures your audio latency
  so the timing windows feel fair on any machine.

## Booth setup

1. Open `index.html` in Chrome — or the link above. The game is a single
   self-contained HTML file: no install, no internet needed.
2. On a second monitor, open the same page with `?board=1` in the address
   bar. It shows the live Top 10 leaderboard and the current match status.
3. That is it. Matches auto-reset to the attract screen, so the next
   players can walk up and press PLAY.

## Tools used

- **Claude (Anthropic)** — AI pair-programmer. The game code was written
  with Claude from the author's design spec (mechanics, 120 BPM synth
  track, situation cards, neon esports look).
- **JetBrains Junie CLI** — installed on the build machine, but not used
  for this code yet: the account has no active AI subscription, and the
  hackathon trial codes arrive around 5 Dec 2026. Real Junie iteration
  is planned for the January build.
- Everything else is vanilla: one HTML file, Canvas 2D, and WebAudio.
  No frameworks, no external assets, no copied code.

## License

MIT — see `LICENSE`.
