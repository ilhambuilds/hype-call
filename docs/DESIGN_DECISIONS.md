# Design Decisions — HYPE CALL (v9.3.0)

Five decisions the author made and kept. Each one lists the alternative that
was rejected and the trade-off that was accepted. These are the author's
calls — AI tools (Junie, Claude) implemented them, they did not choose them.

## 1. One tempo: 120 BPM for every track

- **Decision:** All 10 tracks run at 120 BPM. Tracks differ in synth
  arrangement — melody, bass, drums — not in tempo.
- **Reason:** A booth player walks up with no practice. One tempo means the
  beat is learned once, in the first round, and never re-learned. The game
  is about the duel, not about sight-reading a new tempo every round.
- **Alternative rejected:** A different BPM per track, or a tempo that ramps
  up across rounds. It would make the soundtrack more varied, but every new
  tempo is a new learning curve for a player who has 60 seconds.
- **Trade-off:** The 10 tracks can feel similar to a listener who plays for
  ten minutes straight. Mitigation: distinct synth arrangements per track,
  and sudden death runs a faster beat grid so the final round feels faster.
- **Update (v9.3.0):** the tracks stay at 120 BPM, but a match can still
  speed up — the SPEED UP wild card runs a whole match at 130 BPM, and
  sudden death keeps its faster 160 BPM beat grid. The tempo rule is
  about the soundtrack, not the match.

## 2. First to 3 rounds wins the match

- **Decision:** A match is first to 3 round wins (first to 2 in booth mode).
  At 2-2 the final round is sudden death.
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
  (Perfect 45 ms → 60 ms, Good 90 ms → 120 ms). It never awards a round
  point directly.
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
- **Update (v8.9.12):** the call edge grew teeth — the winner also gets +2
  guaranteed golden notes in the next beat and the loser gets a ~25%
  denser note pattern (never on a drawn call or in sudden death, and
  never stacking across two call wins in a row). The call still never
  awards a round point directly.

## 4. Two players, one screen — no online play, no second phone

- **Decision:** Both coaches play on the same screen, each with their own
  lane and beat button. There is no online mode and no phone-pairing.
- **Reason:** The game is built for the event floor: a crowd, shouting,
  a queue. Two people shoulder to shoulder on one screen is the whole
  point — zero setup, zero pairing, zero waiting for a connection.
- **Alternative rejected:** Online matchmaking (needs accounts, servers and
  stable Wi-Fi — the opposite of a booth game) and two-phone play via a
  local link (pairing friction kills walk-up play).
- **Trade-off:** Nobody can play against a remote friend, and the game
  cannot build an online community on its own. Mitigation: the coach card
  (QR → `card.html`) lets a winner take their result home and share it.

## 5. One self-contained offline HTML file — no PWA, no backend

- **Decision:** The entire game is a single `index.html` (Canvas 2D +
  WebAudio, no frameworks, no external assets). It opens in Chrome and
  runs with no install and no internet.
- **Reason:** Event Wi-Fi is unreliable and a booth machine cannot depend
  on it. A file that opens and plays — on a warnet PC, on a phone, on a
  borrowed laptop — is the most robust thing that exists for this setting.
- **Alternative rejected:** A PWA with a service worker and manifest
  (stronger offline guarantees, but install friction and one more thing
  that can fail on a stranger's device) and any backend (leaderboard sync,
  accounts — cost, latency and a point of failure for a 60-second game).
- **Trade-off:** No cross-device leaderboard sync — the Top 10 lives on the
  booth machine only. That is accepted deliberately: one screen, one
  leaderboard, one queue.
- **Update (v9.3.0):** a service worker (`sw.js`) + manifest were added so
  the game caches itself after the first load and runs with no internet
  at all. The game is still one HTML file making zero network requests
  while playing — the worker only caches, it never installs anything,
  and there is still no account and no backend.
