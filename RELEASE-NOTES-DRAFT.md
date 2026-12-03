# Release notes draft — HYPE CALL v8.9.9 (DRAFT ONLY, do not publish yet)

> This file is a draft for the GitHub Release. Nothing here has been
> published. Create the Release on GitHub only when the author approves the
> push of v8.9.9.

## Title

HYPE CALL v8.9.9 — Fair tie-breaks, honest leaderboard, tested logic

## Body

HYPE CALL is a 2-player esports beat duel built for the event floor: two
coaches face off in short rounds of tactical calls (RUSH / FAKE / HOLD)
and rhythm taps at 120 BPM. A full match lasts 60–100 seconds, resets
cleanly between players, and keeps a local leaderboard for the booth.

Play it here, no install: https://ilhambuilds.github.io/hype-call/

### What changed in v8.9.9

- **Fair tie-breaks:** a round tied on hype and PERFECTs is now a DRAW —
  no point is awarded and the round is replayed. (Before, Player 1 always
  won a tied round.)
- **Honest leaderboard:** the seeded arcade defaults are now tagged DEMO
  on the end screen (Top 5) and in board mode (Top 10). A real player's row
  is never tagged.
- **One version everywhere:** the game file, metadata and README all read
  v8.9.9, and the initials-screen timer is documented as 15 seconds.
- **Tested logic:** `TESTING.md` documents 41 automated tests run against
  the real game in a real browser — RPS, timing windows, hype, sudden
  death, KOTH and first-to-3 — all passing, plus full matches 3-0 with
  0 page errors in normal and LOW mode.
- **Docs for judges:** `docs/DESIGN_DECISIONS.md` records the five author
  decisions behind the game, the README now opens with a real gameplay
  GIF and screenshots, the coach card (`card.html`) is explained, and the
  "10 tracks" claim is clarified to 10 synth arrangements at one 120 BPM
  tempo.

### Links

- Play: https://ilhambuilds.github.io/hype-call/
- Trailer: https://youtu.be/tCfcWjRiIow
- Logic tests: `TESTING.md`
- Design decisions: `docs/DESIGN_DECISIONS.md`
