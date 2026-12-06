# Release notes draft — HYPE CALL v9.3.0 (DRAFT ONLY, do not publish yet)

> This file is a draft for the GitHub Release. Nothing here has been
> published. Create the Release on GitHub only when the author approves.

## Title

HYPE CALL v9.3.0 — Surprises in every match

## Body

HYPE CALL is a 2-player esports beat duel built for the event floor: two
coaches face off in short rounds of tactical calls (RUSH / FAKE / HOLD)
and rhythm taps at 120 BPM. A full match lasts 60–100 seconds, resets
cleanly between players, and keeps a local leaderboard for the booth.

Play it here, no install: https://ilhambuilds.github.io/hype-call/

### What changed in v9.3.0

- **A surprise in every match:** each match draws one wild card (DOUBLE
  HYPE, SPEED UP 130 BPM, GOLD FEVER, SILENT NIGHT or HYPE STORM) that
  changes one rule for the whole match, hides one round's twist as a
  mystery round (`???` until it starts), and gives FOXY one challenge
  in round 2 (5 perfects in a row, 10 notes with no miss, or 2 call
  wins in a row) for bonus hype.
- **Attract mode:** leave the game alone for 9 seconds and it plays a
  silent auto-demo, then cycles through the champion board and a
  call-to-action — the booth sells itself.
- **King of the Hill, hardened:** a queue of up to 8 challengers, a
  3-second NEXT CHALLENGER countdown, champion streaks, and a removable
  champion for booth resets.
- **FOXY speaks 28 lines** (3 pitch variants each, 12 fps lip-sync).
  Line 3 ('Play it now — if you dare') was retired and replaced by three
  alternating dare lines — the newest (line 28, 'Maybe you can try again
  for the best', added in rev16) plays at the loss / game-over moment.
- **Colorblind mode** (palette swap + shapes on the CALL buttons) and
  **offline play** (service worker + manifest; the single file makes
  zero network requests while playing).
- **Coach card:** the end-screen QR now leads to a card in the pixel
  font (Press Start 2P) with PRINT and DOWNLOAD PNG buttons.
- **Fireworks only when a human wins** (rev17): the end-match celebration
  (70 particles + 80-particle rain) no longer fires when the CPU wins —
  losing now shows GAME OVER with the lose sound and FOXY's sad
  expression, and no fireworks. A human-vs-human win still celebrates.
- **FOXY line 28 plays about half the time now** (rev18): the loss /
  game-over rotation is weighted `[26,27,28,28]`, so the newest dare line
  ('Maybe you can try again for the best') comes up in ~48% of losses
  (measured 12/25) instead of 1-in-3 — lines 26 and 27 still rotate.
  Diagnosis: the line, its audio and the rotation were all correct; the
  miss came from the even 1-in-3 split plus rapid REMATCH taps, which cut
  the end-screen line off before it could play — wait a couple of seconds
  on the GAME OVER screen to hear FOXY.
- **No more back-to-back silent rounds** (rev18): a 'silent' twist can no
  longer follow a silent round, and SILENT NIGHT now silences round 1
  only (was the whole match) — measured over 120 rounds, silent rounds
  fell from 42.5% to 25%, and consecutive silent-round pairs from 23 to
  0. The twist picker itself was already even (gold 35, fast 34, silent
  23, storm 28); the pile-up came from SILENT NIGHT whole-match silence
  stacking with twist-silent rounds.
- **Honest note:** Junie's quota ran out during this release, so the
  last five revisions were built directly, without Junie — rev14 (9
  review fixes), rev15 (the surprises above), rev16 (FOXY line 28), rev17
  (fireworks only on a human win) and rev18 (FOXY line 28 weighted + no
  consecutive silent rounds).
  The Junie evidence for v7.4–rev13 is preserved in `.junie/`. Early
  prototypes (v1–v7.3) were built with Claude's assistance; from v7.4
  onward, all implementation went through Junie.
- **Verified:** logic suite 41/41, end-to-end 52/52 plus an independent
  69/69 probe, 0 page errors; rev16 re-verified (syntax 5/5, logic 41/41,
  end-to-end 18 checks + 6 loss-flow checks); rev17 re-verified (25/25
  checks: loss end 0 particles, win end 150 particles); rev18 re-verified
  (23/23 checks: line 28 12/25 losses, 0 consecutive silent rounds).
  One file, about 3.3 MB.

### Links

- Play: https://ilhambuilds.github.io/hype-call/
- Trailer: https://youtu.be/c_nHGclMyzo
- Logic tests: `TESTING.md`
- Design decisions: `docs/DESIGN_DECISIONS.md`
