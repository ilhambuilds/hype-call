# PLAYTEST — solo, real phone (3 Dec 2026)

Honest playtest record. No invented data: everything below is read from the
screen recording itself.

## Session

- **Date:** 3 Dec 2026, ~13:48–13:50 WIB (clock visible in the recording)
- **Player:** ilham (initials HYX), solo, on his own phone (Infinix Hot 20i),
  Chrome, live site https://ilhambuilds.github.io/hype-call/
- **Version:** v8.9.9 (live at the time of recording)
- **Mode:** vs CPU NORMAL, full match, one continuous take
- **Recording:** 118.9 s, 720x1612, with audio (game music + SFX + FOXY voice,
  mean -15 dB). Cropped version (720x1360, phone status bar / browser chrome /
  Android nav bar removed, game area untouched): `playtest-solo-2026-12-03-cropped.mp4`
- **Video link:** https://youtu.be/Eiw78zOkWJE (regular video, landscape 1280x720, uploaded 3 Dec 2026; title + description verified word-for-word)

## Result — lost 2-3 to CPU

| Round | Winner | Score (HYX - CPU) |
|-------|--------|-------------------|
| 1 | HYX | 1620 - 1020 |
| 2 | HYX | 2380 - 1590 (HYPE BURST) |
| 3 | CPU | 1640 - 1920 |
| 4 | CPU | 1550 - 1790 |
| 5 (sudden death, 2-2) | CPU | 1600 - 1780 |

Match stats (end screen, read from the recording):

- HYX round accuracy: 87% / 95% / 90% / 100% / 96%, best combo x10, peak hype 2380
- CPU round accuracy: 80% / 76% / 76% / 76% / 70%, best combo x6, peak hype 1920
- Headline "ACCURACY 72%" is the **match winner's** (CPU's) accuracy — see note below

## Full loop verified in the recording

Menu (career: 15 matches, 4 wins, 93%, 154 PERFECT) -> initials entry
(15 s timer counts down, HYX picked) -> CALL (RUSH/HOLD/FAKE) -> REVEAL
-> READY -> BEAT (120 BPM) -> rounds resolve -> sudden death at 2-2
("SUDDEN DEATH - FASTER BEAT!" shown) -> GAME OVER (COACH OF THE BOOTH: CPU)
-> TOP 5 leaderboard + MATCH STATS -> REMATCH / CONTINUE buttons.
FOXY lines 1, 2 and 3 all appear at their slots. No crash, no freeze, no
error visible at any point in 118 s.

## Notes (not bugs, not blockers)

1. **Headline accuracy belongs to the winner.** The end screen shows
   "ROUNDS 2-3 ACCURACY 72%" under "COACH OF THE BOOTH CPU" — 72% is CPU's
   match accuracy, not the player's. The player's own per-round accuracies
   are on the MATCH STATS line. Readable as designed, but a first-time
   viewer can misread it as the player's number.
2. **Top 5 is sorted by wins, then hype.** HYX lost this match (0 wins), so
   this entry does not appear in the top 5 — expected, not a bug.
3. **FOXY mouth at match end:** in this recording the end-screen mouth reads
   as one normal smile — no double mouth, no white tooth block visible at
   this resolution. Final verdict is still the player's own eyes.
4. **A loss is still a valid playtest.** The bot winning 3-2 proves the bot
   genuinely contests the match; the video's value is the full loop, not the
   result.


---

## Playtest sheet (merged from docs/PLAYTEST.md)

# HYPE CALL — Playtest notes sheet (for ilham)

**What this is:** the sheet for the §7 playtest. The agent cannot do this
— it needs 10–20 real strangers, on a phone and on a big screen. Run it
at a real booth / gathering, one player at a time, and fill one row per
player. The results go into the Devpost write-up (Impact section) and the
trailer.

**Game version to test:** v9.3.0 rev28 (live at
https://ilhambuilds.github.io/hype-call/ — check the file is the live one:
open the link, play once, confirm the hint screen + new song names appear).

## Setup (5 minutes)

1. One phone with the game open on the attract screen (portrait).
   Optional: a second screen with `?board=1` for the Top 10.
2. Booth mode on (`?booth=1`) if you want race-to-2 + auto-reset.
3. Do NOT explain the game first. Hand them the phone on the attract
   screen and say only: "coba main" (try playing).
4. Watch. Do not help unless they are stuck for more than 30 seconds.
5. Ask for permission before filming any reaction ("boleh aku rekam
   reaksinya buat video?").

## One row per player

| # | Player (initials / desc) | Device (phone / big screen) | Understood without explanation? (Y/N) | Seconds until first beat tap | Session duration | Matches played | Wanted to play again? (Y/N) | Main confusion (one line) | Quote / reaction (exact words) |
|---|---|---|---|---|---|---|---|---|---|
| 1 | | | | | | | | | |
| 2 | | | | | | | | | |
| 3 | | | | | | | | | |
| 4 | | | | | | | | | |
| 5 | | | | | | | | | |
| 6 | | | | | | | | | |
| 7 | | | | | | | | | |
| 8 | | | | | | | | | |
| 9 | | | | | | | | | |
| 10 | | | | | | | | | |
| 11 | | | | | | | | | |
| 12 | | | | | | | | | |
| 13 | | | | | | | | | |
| 14 | | | | | | | | | |
| 15 | | | | | | | | | |
| 16 | | | | | | | | | |
| 17 | | | | | | | | | |
| 18 | | | | | | | | | |
| 19 | | | | | | | | | |
| 20 | | | | | | | | | |

## What to record (the fields explained)

- **Understood without explanation?** Did they get to the first beat tap
  without you explaining anything? Y/N. If N, write what they did not
  get in "Main confusion".
- **Seconds until first beat tap:** start the timer when they first touch
  the phone; stop it at their first tap on the yellow line in a beat
  phase. Target: under 30 s.
- **Session duration:** from first touch to when they hand the phone back
  (or the game returns to attract). Target: 60–100 s per match.
- **Matches played:** how many full matches they played (1, 2, 3...).
- **Wanted to play again?** Ask directly after they finish: "mau main
  lagi?" Y/N. Target: >30% say yes.
- **Main confusion:** the ONE thing that confused them most (e.g. "didn't
  know which button is the beat button", "didn't understand RUSH beats
  FAKE", "didn't see the hint screen"). One line only.
- **Quote / reaction:** their exact words, in their language. Take 2–3
  good quotes (or short reaction videos, with permission) for the trailer
  and the write-up.

## After the session (5 minutes)

1. Count: how many players total, how many understood without
   explanation (Y count), average seconds to first beat tap, average
   session duration, average matches per player, rematch rate (% who
   wanted to play again).
2. Matches per hour: count how many full matches happened in one hour of
   booth time (or estimate: 3600 / (avg session + ~30 s turnover)).
3. Top 3 confusions (the ones that came up most).
4. Best 2–3 quotes (with permission to use them).
5. Send the numbers + quotes to Joyyi (Ilham's AI agent) — they go into the Devpost write-up
   (Impact section, replacing the design targets) and the trailer.

## Targets (design targets, not results yet)

- Understand without explanation: ≥80% of players.
- Seconds to first beat tap: <30 s.
- Match length: 60–100 s.
- Rematch rate: >30%.
- Throughput: ~20–30 matches per hour on one device.
