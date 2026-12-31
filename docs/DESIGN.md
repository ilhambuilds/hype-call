# Design Decisions — HYPE CALL (v9.4.18 rev201)

Five decisions the author made and kept. Each one lists the alternative that
was rejected and the trade-off that was accepted. These are the author's
calls — AI tools implemented them, they did not choose them. Where a decision
changed later, the current rule comes first and the older one is kept as history.

## 1. One tempo per difficulty, a new song each round

- **Decision:** The tempo follows the difficulty: EASY 100 BPM, NORMAL
  120 BPM, HARD 140 BPM. PERSONAL BEST opens
  every match, and each later round changes song without repeats.
  The deciding round still speeds up to 160 BPM.
- **Reason:** Rounds in a difficulty share one base tempo, so a player who
  learns the beat keeps it. The same opening song gives the game a
  melody people remember, and new songs keep later rounds fresh.
- **Alternative rejected:** A different BPM for every song. Every new tempo
  is a new learning curve for a player who has about a minute.
- **Trade-off:** A player hears only a few of the 25 songs in one match.
- **Exceptions:** the DOUBLE TIME twist runs a round 10 BPM faster. With
  PARTY RULES on, a wild card can also change the tempo.
- **History:** up to rev18 every song ran at 120 BPM. Tempo per difficulty
  came in rev19, 25 songs grouped by difficulty in rev201, and songs were
  matched to themes. One update played a single song for the whole match;
  the current rule replaced it.

## 2. First to 3 rounds wins the match

- **Decision:** A match is first to 3 round wins (first to 2 in QUICK DUEL).
  At 2-2, or 1-1 in QUICK DUEL, the final round is sudden death.
- **Reason:** A match lasts 60–100 seconds — short enough that the queue at
  a booth keeps moving, long enough for a comeback. First to 3 gives a
  player who loses the opening round two more chances to answer.
- **Alternative rejected:** First to 5 (matches drag past two minutes and
  the queue stalls) and single-round matches (one lucky round decides
  everything, no comeback story).
- **Trade-off:** A match can end 3-0 in about a minute, which feels short
  to a spectator. Mitigation: instant rematch and King of the Hill keep the
  winner on the machine.

## 3. The CALL gives +200 hype and a wider timing window — not points

- **Decision:** Winning the CALL phase (RUSH beats FAKE, FAKE beats HOLD,
  HOLD beats RUSH) gives +200 hype and a wider beat timing window
  (Perfect 45 ms → 50 ms, Good 90 ms → 100 ms; on HARD 40 → 45 and
  75 → 85). Both players get the same notes. It never awards a round point
  directly.
- **Reason:** The tactic has to matter — otherwise the CALL phase is
  decoration — but it must not kill rhythm skill. A coach who loses the
  call can still win the round by playing the beat better.
- **Alternative rejected:** Call winner takes the round outright (tactics
  would dominate; the rhythm half would be pointless) and call winner gets
  only hype with no timing edge (the call would feel weightless).
- **Trade-off:** The edge is invisible to a first-time player until they
  notice their Perfect window feels bigger. Mitigation: the reveal screen
  states the edge out loud ("RUSH smashes through FAKE…") and the wider
  window is documented in How to Play.
- **History:** in v8.9.12 the edge was larger: extra golden notes for the
  winner, a denser pattern for the loser, and later +400 hype. In simulation
  the CALL winner took about 94% of rounds, so rev201 removed the extra
  notes, cut the bonus to +200 and narrowed the timing edge. It is now about
  70-75% (simulation, not real players).

## 4. Two players, one screen — no online play

- **Decision:** Both coaches play on the same screen, each with their own
  lane and beat button. There is no online mode, and the public
  game needs no phone pairing.
- **Reason:** The game is built for the event floor: a crowd, shouting,
  a queue. Two people shoulder to shoulder on one screen is the whole
  point — zero setup, zero pairing, zero waiting for a connection.
- **Alternative rejected:** Online matchmaking (needs accounts, servers and
  stable Wi-Fi — the opposite of a booth game) and two-phone play via a
  local link (pairing friction kills walk-up play).
- **Trade-off:** Nobody can play against a remote friend, and the game
  cannot build an online community on its own. Mitigation: the coach card
  (QR → `card.html`) lets a winner take their result home and share it.
- **Update:** the code also has an optional PHONE VS PHONE mode. It appears
  only when a local booth server answers, so it is not part of the public
  site, and it has not been tested with two real phones.

## 5. One self-contained HTML file — offline after first load, no backend

- **Decision:** The entire game is a single `index.html` (Canvas 2D +
  WebAudio, no frameworks, no external assets). It opens in Chrome with no
  install, and a service worker keeps it running offline after the first load.
- **Reason:** Event Wi-Fi is unreliable and a booth machine cannot depend
  on it. A file that opens and plays — on a warnet PC, on a phone, on a
  borrowed laptop — is the most robust thing that exists for this setting.
- **Alternative rejected:** Any backend (leaderboard sync, accounts — cost,
  latency and a point of failure for a 60-second game).
- **Trade-off:** No cross-device leaderboard sync — the Top 10 lives on the
  booth machine only. That is accepted deliberately: one screen, one
  leaderboard, one queue.
- **History:** a PWA was first rejected because of install friction. In
  v9.3.0 a service worker (`sw.js`) and manifest were added after all. They
  cache the game, and nobody has to install anything to play.
