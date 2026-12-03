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
