# HYPE CALL

> **Update 19 December 2026 — rev190 index pushed, docs sync pending:** game
> **v9.4.7 rev190** (pushed index md5
> `8f84e1e9de5c1bacf4d93713dcc03909`, version meta
> `9.4.7-rev190`, 4,759,137 bytes; commit `2e6e85c0`) + coach card rev140
> unchanged. This rev190 is the 18 December chain built on live rev189g
> (celah/audit fixes, HARD portrait note spacing, operator-panel scroll
> and comment-leak fixes, FOXY point-wave-point loop and GAME OVER title
> on CPU loss, and pure sudden-death chiptune rhythm for the 10 EASY /
> NORMAL songs at unchanged 100 / 120 BPM) — it is **not** the abandoned
> 17 December rev190 FOXY-speaking preview. The public live build is
> now rev190; these docs and the rev190 screenshots are prepared
> locally and still need their own docs push. **Open TODO:** the
> service-worker cache is still rev189g (`sw.js` unchanged in the
> rev190 index commit) — bump it to rev190 and md5-verify the live
> site against the pushed index. Honest
> limits: headless/solo playtest only; physical Infinix lag, real QR
> camera scan, two-phone hotspot, booth monitor and physical gamepad
> still unproven. The public trailer / AI Workflow Story links below
> still show rev185-era footage; the rev189g recut exists locally but
> has not been uploaded, so no new video URL is claimed here.
>

> **Update 18 December 2026 — rev189g live:** game **v9.4.4 rev189g** (index md5 `89046c223f397bd4575c0ab78889a70c`, version meta `9.4.4-rev189g`, service-worker cache rev189g) + coach card rev140 unchanged. Basis: Ilham's rev188 polished through rev189b–rev189f with the AI bot inside Bash.tv (doodle crowd, splash FOXY, glowing/smooth notes), then rev189g inspection/fixes with Muse outside Bash.tv (FOXY sad → point → motivating wave pose locked on CPU loss, portrait arena-poster/QR layout, landscape tutorial placement). Gameplay/BPM/scoring/storage unchanged from rev189f. Verified headless: fresh FOXY-lock harness 24 assertions pass, 0 page errors. Honest limits: headless/solo playtest only; physical Infinix lag, real QR camera scan, two-phone hotspot, booth monitor and physical gamepad still unproven. Screenshots/video links below may still show rev185/rev186 until the rev189g recut is uploaded.

**2-player offline rhythm duel built to hype event booths.**

HYPE CALL is a zero-setup, 2-player local rhythm duel built to turn any Cloud9 x JetBrains event booth into a roaring esports stage. Two attendees face off head-to-head on one screen: first they CALL rock-paper-scissors mind games, then they BEAT the rhythm to prove it, while an 8-player King of the Hill queue keeps the booth line moving and the crowd cheering.

Two coaches. One beat. First to three rounds. A full match lasts
60–100 seconds, resets cleanly between players, and keeps a local
leaderboard for the booth.

Built for **Cloud9 x JetBrains: Sky's The Limit Hackathon 2026 — Category 3,
Event Mini Game**.

- ▶️ **Play Standard Mode:** https://ilhambuilds.github.io/hype-call/
- 🎪 **Play Booth Mode (1-tap QUICK DUEL):** https://ilhambuilds.github.io/hype-call/?booth=1
- 📺 **Second-monitor leaderboard:** https://ilhambuilds.github.io/hype-call/?board=1
- 🛠️ **Operator panel:** open Booth Mode, then tap the top-left corner 5 times quickly
- 🎬 **Demo trailer:** https://youtu.be/l-hS79gTZqk (public cut, rev185-era footage; rev189g/rev190 recut not uploaded yet)
- 🤖 **AI Workflow Story:** https://youtu.be/EWWdNfMzo7U (public cut, rev185-era footage; rev189g/rev190 recut not uploaded yet)

![HYPE CALL rev190 booth attract screen with 1-tap QUICK DUEL](docs/screenshots/rev190-booth-attract.png)

| ![rev190 CALL phase with counter-triangle badge](docs/screenshots/rev190-call.png) | ![rev190 BEAT phase](docs/screenshots/rev190-beat.png) | ![rev190 second-monitor leaderboard](docs/screenshots/rev190-board.png) |
|---|---|---|
| CALL phase (rev190) | BEAT phase (rev190) | Leaderboard board (rev190) |

![rev190 Circle Drop beat style](docs/screenshots/rev190-circle.png)

Screenshots above are real gameplay captured headless (1280x720,
PERFORMANCE FULL, booth mode, 0 page errors) from the rev190 final
preview build (19 December 2026, preview index md5
`74e795dc2876dedc67d5f0457c07f646`, meta `9.4.7-rev190-final-preview`;
pushed index is the same code with meta `9.4.7-rev190`, md5
`8f84e1e9de5c1bacf4d93713dcc03909`;
board uses seeded local leaderboard/queue data for display): the booth
attract screen with 1-tap QUICK DUEL, a CALL phase with the
counter-triangle badge, the BEAT phase, the second-monitor leaderboard,
and Circle Drop, the official third beat style. Earlier rev185/rev189g
captures remain in `docs/` as history.

## Play in under 10 seconds

1. Open **https://ilhambuilds.github.io/hype-call/** — no install, no
   account, no download.
2. Tap PLAY, type your 3-letter arcade initials.
3. Pick a CALL — RUSH, FAKE or HOLD — then tap the beat pads exactly on
   the yellow line (Classic Tap on phones; Arrow Dance and Circle Drop
   are PC / booth-monitor only, phones always play Classic Tap).
4. Win 3 rounds to become Coach of the Booth.

Current live build: **v9.4.4 rev189g** (game, 18 December 2026, index
md5 `89046c223f397bd4575c0ab78889a70c`, version meta `9.4.4-rev189g`,
service-worker cache rev189g) + coach card **rev140** (unchanged) — one
self-contained HTML file, about **4.8 MB** (4,754,517 bytes), plus
`sw.js`, `manifest.webmanifest` and `card.html` (~362 KB). The rev190
index on top of it (4,759,137 bytes, commit `2e6e85c0`) is documented
in the banner at the top of this file; live-site md5 verification and
the sw.js cache bump are still open. Once loaded it needs no internet to play.

What rev190 changes on top of rev189g:

- **Celah/audit fixes:** KOTH champion rotation now retires the champion
  when the operator max-defenses limit is reached, booth mode no longer
  persists a visitor's colorblind toggle, the operator panel focuses
  correctly, and the operator live view is throttled/encoded off the
  render path instead of posting every frame.
- **HARD portrait:** Classic Tap notes on a narrow portrait phone are
  thinner with a clear gap between dense spam notes, hit/lane glow is
  flattened in that mode, the attract tutorial sits below the JetBrains
  flag, and the end-screen NEXT DUEL button stays whole in portrait
  (label follows rotation).
- **Operator panel + end screen:** the panel opens scrolled to the top,
  the GAMEPAD TESTER title is fully visible in portrait, no raw comment
  text leaks into the panel, quick-duel wins title correctly for both
  coaches, and on CPU loss FOXY loops point-wave-point with the
  existing frames (static wave under reduce motion, never back to sad)
  under a GAME OVER / TRY AGAIN, COACH! title.
- **Chiptune:** the 10 EASY (100 BPM) and NORMAL (120 BPM) songs now
  play the pure sudden-death rhythm — same timbre, volume and pattern
  as the sudden-death track, only the tempo and each song's
  melody/root differ. HARD and sudden death are unchanged. BPM,
  scoring and storage are unchanged everywhere.


## How to play

Each round has two phases:

1. **CALL phase (5 seconds).** A situation card appears with a scout report.
   Each coach picks one call:
   - **RUSH** beats **FAKE**
   - **FAKE** beats **HOLD**
   - **HOLD** beats **RUSH**
   - Winning the call gives **+400 hype** and a **33% wider timing window**
     for the beat phase, plus a real edge in the next beat: the winner gets
     **+2 guaranteed golden notes** in their lane, the loser gets a **~25%
     denser note pattern**. No edge on a drawn call or in sudden death.
2. **BEAT phase (10 seconds).** Notes travel down each coach's lane on a
   synth track whose tempo follows the difficulty — EASY 100 BPM, NORMAL
   120 BPM, HARD 140 BPM (sudden death 160 BPM). There are three official
   beat styles — **Classic Tap** (one beat button), **Arrow Dance**
   (mirrored four-arrow lanes) and **Circle Drop** (mirrored four coloured
   lanes, red / yellow / green / blue, with long holds). Tap exactly on
   the thick yellow line; notes are large and long notes are slim capsules:
   - **Perfect (±45 ms): 100 hype** (60 ms with the call edge)
   - **Good (±90 ms): 50 hype** (120 ms with the call edge), labelled
     **GOOD · EARLY** or **GOOD · LATE** so you learn your timing
   - **Arrow Dance / Circle Drop early catch:** a human tap up to
     **190 ms before the line** (220 ms with the call edge) still catches
     the note as GOOD · EARLY, before it touches the line; the CPU does
     not get this early window, and Classic Tap timing is unchanged
   - **Miss / EARLY / LATE:** breaks your combo. Combos multiply hype
     (x1 / x2 / x3). Repeated empty Classic Tap spam is penalised in
     escalating steps (40 / 80 / 120, max 160 hype, combo breaks, and the
     spam taps count in the accuracy denominator), so mashing cannot win;
     one honest early tap stays safe

The hype meter decides the round. **First to win 3 rounds becomes Coach of
the Booth.** At 2-2 the final round is **SUDDEN DEATH** — a faster beat,
winner takes the match.

A first-time player gets a one-screen hint (skippable, auto-advances after
10 s) before their first match, and the attract screen cycles short how-to
captions (RPS triangle, tap the beat, first to 3) so the game explains
itself while nobody is playing.

## Features

- **Duel RPS + rhythm:** two mechanics in one round — the call sets the
  edge, the beat decides the round.
- **AI coach** with three difficulty levels — EASY is genuinely easy
  (CPU tap accuracy about 36% in Classic Tap and 29% in Arrow Dance /
  Circle Drop in the rev174 beginner simulation, where a beginner model
  won 95.0% / 97.6% / 97.5% of EASY matches by style), NORMAL (~73%),
  HARD (~90%) — and it adapts: it learns your favourite
  call and shifts its timing to your weak side. Playing alone? If Player 2
  does not join within 15 seconds at the name screen, an AI coach jumps in
  automatically.
- **Two humans, one phone:** both coaches play on the same screen, each
  with their own lane and beat button.
- **FOXY, the coach mascot:** 28 lines (27 active — line 3 retired),
  3 pitch variants each, 81 clips + WIN/LOSE, 12 fps lip-sync, pixel
  trophies and medals on the end screen, and a pixel-art crowd that
  reacts to the match.
- **Arena spectacle (rev113–rev115):** the attract screen works like a
  booth billboard — giant title, rotating sunburst, sweeping spotlights,
  a lightstick wave over the crowd and a highlight ring for FOXY — and
  the big moments (CALL reveal, HYPE BURST, round win, sudden death,
  champion) get winner-coloured spotlights, shock rings and confetti.
  Every effect is gated by the adaptive performance tiers below: weak
  devices in LOW/POTATO mode get zero particles and zero spotlight
  sprites, so the beat stays smooth on a low-end phone.
- **How to play (rev116):** the in-game HOW TO PLAY screen explains the
  whole loop in four numbered English lines for booth spectators — CALL
  is rock-paper-scissors (RUSH > FAKE > HOLD > RUSH, win the call =
  +hype and gold notes), BEAT timing on the yellow line, the HYPE meter
  into HYPE BURST, and first to 3 rounds with sudden death at 2-2.
- **25 synthesized chiptune patterns in total** (WebAudio, no audio
  files), tempo set by difficulty. Rev153 added **15 new arcade chiptune
  tracks** with beatbox drums — 5 for EASY (Coin Pop Parade, Pixel Soda
  Shop, Tiny Trophy Hop, Bubble Cabinet, Sunny Joystick), 5 for NORMAL
  (Neon Quarter Rush, Turbo Button Club, Laser Leaderboard, Combo
  Carnival, Champion Circuit) and 5 for HARD (Rampage Circuit,
  Dreadnought Drive, Champion Overdrive, Swagger Stinger, Stalker
  Finale) — and those 15 now form the three difficulty decks, each
  shuffled with no repeat until the deck is exhausted. The other 10
  patterns (the 5 bouncy tracks, Drive / Groove / Hero / Night, and the
  ORIGINAL sudden-death track) stay in the pause-menu SONG picker
  (AUTO + 25 entries), which overrides everything; sudden death keeps
  the ORIGINAL track. Menu / attract and trailer backsound is "Chip Tune Beat" by
  lotsofsounds (CC0) — it is not an original Ilham/Jolly track; see
  `CREDITS.md`. The match chiptune is original WebAudio synthesized
  by the game code.
- **King of the Hill:** the winner stays as champion, the loser is replaced
  by the next challenger in the queue — built for the event floor. Up to 8
  coaches can join the queue from the name screen; after the end screen
  (leaderboard, debrief, card QR — no timer, tap CONTINUE when ready),
  a 3-second NEXT CHALLENGER countdown brings the next player in. The
  champion's streak is tracked. KOTH matches are human vs human only
  (no CPU fill-in). The champion cannot change difficulty from the
  player Settings screen while KOTH is on; the booth operator sets the
  **KOTH DIFFICULTY** (EASY 100 BPM / NORMAL 120 / HARD 140) in the
  operator panel, it is saved on the booth device and applies from the
  next KOTH match.
- **Coach card (`card.html`, ~362 KB, self-contained, rev140, unchanged in rev190):** after a
  match, the end screen shows a QR code linking to a shareable coach card
  with your match stats. Rarity gates (rev128, earned not given): ROOKIE
  CALLER win EASY, TACTICAL COACH win NORMAL, CLUTCH MASTER win HARD,
  BOOTH CHAMPION win King of the Hill (champion streak 1+; Quick Duel and
  solo do not count), UNSTOPPABLE STREAK King of the Hill champion
  streak 5+, and CLOUD NINE LEGEND only for a HARD champion who beats
  7 challengers (champion streak 7+). A **CARD DEX** button on the attract
  screen lists all 6 cards and their unlock rules, and the operator panel
  has **PREVIEW CARDS (6 TIERS)** plus `card.html?demo=1` so judges can
  inspect every tier without grinding. The front is a pixel group-selfie: all 15 crowd
  characters packed shoulder to shoulder in two stacked rows (drawn with
  the game's own crowd code, same designs as in the arena), a small FOXY
  beside your initials, a photo frame and your stats on a navy
  pixel-sparkle background. FOXY holds the megaphone on regular booth
  cards; only an UNSTOPPABLE STREAK (champion streak 5+) or CLOUD NINE LEGEND
  (HARD champion streak 7+) gets the short pixel FOXY holding the trophy. The back is
  pixel too: SCAN TO PLAY, the short pixel trophy FOXY and a QR code back
  to the game. Rarity is readable at a glance: winner borders
  follow the difficulty (cyan EASY, pink NORMAL, orange HARD), champion
  is gold, a top champion streak gets a strong gold glow, and legendary
  is the most luxurious — holographic animated gold border, a pixel
  crown above the initials and a special gradient background; the back
  follows the same rarity accents. Front and back are exactly the same
  size on screen, and print at the same 170 x 266.8 mm on A4, one card
  centred per page. The card carries a sky-blue (since rev129) **CLOUD9 BOOTH
  EDITION** pill badge and esports rarity titles (ROOKIE CALLER /
  TACTICAL COACH / CLUTCH MASTER / BOOTH CHAMPION / UNSTOPPABLE STREAK /
  CLOUD NINE LEGEND); payload, QR and print size are unchanged.
  Since rev86 the end screen also shows a per-player DEBRIEF: accuracy,
  CALL win rate, a big S/A/B/C rank, PERFECT/GOOD/MISS counts, best combo
  and total hype — all from the real match, no invented numbers.
  The frame keeps the rarity colour (cyan EASY, pink NORMAL, orange
  HARD, gold champion, holographic gold legendary). The card has PRINT and DOWNLOAD PNG
  buttons, plus the photo frame — tap it to add your photo from the
  camera or gallery; the photo is
  downscaled to 200x200 and stored only in localStorage on your own
  phone, never uploaded and never put in the QR link.
- **Offline arena-poster photo card (rev149–rev152, design B):** every
  named winner — Quick Duel claim, names match, solo and King of the Hill
  alike — also gets an on-screen **HYPE CALL ARENA POSTER** card on the
  end screen that can simply be photographed with a phone: no internet,
  no account and no scan needed. It sits beside the QR coach card above,
  which still needs internet on the player's phone for its first scan.
- **Surprises in every match:** a wild card (one per match — one of nine:
  DOUBLE HYPE, SPEED UP, GOLD FEVER, HYPE STORM, BLIND BEAT, COMBO RUSH,
  DOUBLE NOTES, SLOW MO, PERFECT ONLY), a mystery round (twist
  hidden until the round starts), and a FOXY challenge in round 2 (bonus
  hype for a streak goal).
- **26 arena themes** (default CLOUD9; booth mode starts on CLOUD9 ARENA) and **56 situation cards**; a theme
  shuffle every round (never the same theme twice in a row).
- **Colorblind mode:** a settings toggle (or `?cb=1`) swaps the palette
  and adds shapes to the CALL buttons (▲ ■ ◆) and lane patterns.
- **Reduced motion:** a manual toggle in pause / settings (saved to
  localStorage) turns off screen shake, flames, particles and the burst
  flash, and weak phones switch it on automatically. The crowd and the
  spin wheel keep moving in reduced motion / low tiers — the booth never
  looks frozen — while the heavy effects stay trimmed. Gameplay and
  score are unchanged.
- **Offline:** a service worker + manifest cache the game after the first
  load — the single file makes zero network requests while playing.
  `card.html` is cached too (service-worker cache rev189g; index.html +
  card.html are network-first, the manifest cache-first), so a previously
  opened card loads offline; the first scan still needs internet on the player's phone (see
  Honest limits).
- **Booth mode** (`?booth=1`): **QUICK DUEL (1-TAP START)** on the
  attract screen starts a first-to-2 two-player duel instantly
  (placeholder names, no name entry up front); when it ends the winner
  claims their 3-letter initials before the QR appears, so the card,
  leaderboard and per-person streak carry the real winner, never the
  placeholder; **ENTER NAMES / KOTH
  QUEUE** keeps the normal first-to-3 match. In booth mode only, idle
  how-to/calibration, name-entry, initials-claim and end/leaderboard/QR
  screens return to attract (or to the next KOTH challenger) after the
  operator JOIN / IDLE TIMEOUT (default 15s) with a "STILL THERE?"
  warning in the last 8 seconds that never covers the QR; standard mode
  keeps the end screen untimed. REMATCH is hidden while the KOTH queue
  is not empty so a pair cannot bypass the queue, Quick Duel NEXT DUEL
  is capped at 2 in a row, and the operator panel has a FORCE END
  button that returns a stuck screen to attract without clearing the
  leaderboard, champion or queue. Fullscreen is **manual only** (an
  explicit FULLSCREEN button in pause / the operator panel — the game
  never forces fullscreen by itself), plus wake lock, starting
  on the CLOUD9 ARENA theme. Tapping anywhere on the attract screen does
  **not** start a match by accident: only the explicit play buttons,
  Enter / Space or gamepad A start. **Board mode** (`?board=1`): live Top 10 on a second monitor.
- **Booth hardening + operator controls (rev143):**
  visitor Settings in booth mode show MODE, BEAT STYLE, SOUND, CPU, THEME
  and KING OF THE HILL as dimmed `OPERATOR ONLY` rows; tapping them changes
  nothing. Pause, Settings and the operator panel also return to attract
  after the operator idle timeout (with the STILL THERE warning), without
  clearing the leaderboard, champion or KOTH queue. Staff change MODE,
  BEAT STYLE and THEME from the operator panel; those three controls are
  disabled during a match/end screen. Wake lock is re-acquired after a
  release, after the tab becomes visible again, and on the next booth
  input. Rev143 also fixes FOXY's solo-CPU call-streak
  counter so two lost CALLs in a row trigger her contextual line.
- **Rev188–rev190 chain (current line):** doodle crowd, splash FOXY and smooth Classic notes (rev189b–rev189f, Bash.tv polish), FOXY pose lock and portrait/landscape layout fixes (rev189g, live), then celah fixes, HARD portrait spacing, operator-panel fixes, FOXY point-wave-point loop and pure sudden-death chiptune for EASY/NORMAL (rev190 index pushed, docs sync pending — see banner).
- **Rev144–rev186 chain:** EARLY/LATE timing feedback and a
  clearer visual hierarchy (rev144–rev145); claim anti-mistap confirmation
  plus a claim guard so Enter-spam cannot duplicate or skip the initials
  claim (rev146, rev159); the offline arena-poster photo card above
  (rev149–rev152); the 15 new chiptune tracks above (rev153); phone
  audio/performance passes — end-screen layout, lighter audio/render,
  no decorative particles on phones (rev154–rev155) and audit fixes
  including adaptive CPU Arrow HARD (rev156–rev157); operator safety —
  custom English confirmation popups for Clear Champion / Clear
  Leaderboard / Force End with one Close at the panel bottom (rev158),
  KOTH queue removal is **operator-only** (participants cannot remove
  themselves; the attract queue shows names and order only, rev160), and
  the operator panel is **closed completely mid-match** (rev161);
  **Circle Drop is the official third beat style** — mirrored 4 lanes in
  red / yellow / green / blue (P2 mirrored), long holds, and a gold glow
  that reads distinctly from the yellow lane (rev162–rev164), with
  **Arrow Dance mirrored** the same way so both lanes differ but stay
  fair (rev163) and an operator **gamepad tester** (rev164); phone pads
  for Circle and Arrow sat four in a row aligned exactly under their
  lanes (rev169, superseded by rev180 below: Arrow/Circle are now
  PC / booth-monitor only and phones are forced to Classic Tap); landscape and portrait layouts are tidied with no
  overlap and no squashing (rev170, rev172–rev173, rev175), the crowd
  (rev171) and spin wheel (since rev176) keep moving in reduced motion, weak
  phones auto-enable reduced motion, fullscreen is manual only
  (rev170), attract taps no longer start initials by accident, the
  yellow hit line is thick and notes are bigger (rev173), long-note
  capsules are slim, Arrow/Circle catch notes up to 190 ms early as
  GOOD · EARLY, CPU EASY is genuinely easy (rev174), and Classic Tap
  spam carries the escalating penalty above (rev175), and Settings
  `PERFORMANCE: AUTO / FULL` lets a judge force full particles on a
  phone while AUTO (default) keeps weak phones safe (rev177; booth
  visitors locked OPERATOR ONLY). The rev178–rev185 preview chain then
  landed together in rev185: audit and KOTH/booth hardening (rev178–
  rev179), Arrow Dance and Circle Drop became **PC / booth-monitor
  only** with phones forced to Classic Tap (rev180), FOXY's KOTH voice
  is no longer cut off (rev181), winner-first CSV rounds (rev182),
  warmer match chiptune (rev183), disco gated to PERFORMANCE FULL /
  full desktop booth (rev184), and playtest fixes plus the phone-lag
  DPR cap (rev185; see Tests), then small polish only in rev186
  (MORE + / MENU - glyphs, desktop title spacing, inline SVG favicon;
  gameplay unchanged). There is **no
  phone-controller mode** in rev190: the rev165–rev168 prototype was
  removed in rev169, so the booth stays one screen with
  keyboard / touch / gamepad and needs no internet.
- **CSV export** (`hypecall-booth-<event>.csv`) of booth results from the operator
  panel, with the event name in the filename, in metadata rows and in a
  leading `event` column on both tables. Rounds are always exported
  winner-first under a `rounds (winner first)` header (rev182), and
  older saved data is migrated to that order.
- **One link, both modes (rev134, hardened in rev143):** standard-mode
  Settings has a top `MODE: STANDARD / MODE: BOOTH (EVENT)` switch — booth
  and standard live in the same game file and the same link, switching live
  without a reload (the choice is saved; `?booth=1` still works as a direct
  link). In booth mode that row is locked for visitors and staff switch
  modes from the operator panel instead. Desktop screens (width >= 1024) always run full visual
  performance — stage lights, beams and equalizer stay on instead of
  being dropped by the adaptive tier on 4-core PCs (explicit
  `?low=1` / `?potato=1` overrides are still honoured; phones stay
  adaptive).
- **PC CALL arrows for P2 (rev136):** on PC the magenta coach picks
  the CALL with the arrow keys — left = RUSH, up = HOLD, right = FAKE
  (pad labels show the arrows; J / K / L no longer pick a call).
  P1 keeps A / S / D. Phone touch pads, P2 initials entry (J / K / L),
  Classic Tap beat (H) and Arrow Dance are unchanged.
- **Scannable QR, no CRT overlay (rev137):** the arcade CRT scanline
  overlay is removed completely (including its Settings toggle) after
  it was found covering the end-screen QR and blocking phone scans.
  The QR now uses a standard 4-module quiet zone, solid black modules
  on white, integer cells, and a larger size on PC and phone.
- **Theme objects, FOXY front rig, still scenery (rev138–rev139):**
  theme animals are replaced by theme objects (lanterns, gears, igloos,
  anchors and more); heavy scenery that should not move — igloos,
  pyramids, anchors, trees, speakers, gears, planets — now stands
  perfectly still, and floor reflections no longer wobble outside the
  SUNSET sea theme, while light things (stars, lanterns, bubbles,
  falling leaves) keep their gentle motion. FOXY uses the front-facing
  trailer art with a layered rig (head lag, breathing squash, lip-sync
  mouth), holds the megaphone only on the attract screen, and stands
  straight on the end/leaderboard screen. The initials-screen crowd
  swaps front and back rows in groups.
- **Booth queue safety, even brightness (rev140):** booth-only idle
  timeout on end / initials-claim / name screens (operator JOIN / IDLE
  TIMEOUT, default 15s, STILL THERE warning, QR never covered;
  standard mode end stays untimed); REMATCH hidden and blocked while
  the KOTH queue is not empty and Quick Duel NEXT DUEL capped at 2;
  operator FORCE END returns a stuck screen to attract without
  clearing leaderboard/champion/queue. The beat brightness pulse is
  flattened so the screen no longer throbs bright/dim. FOXY's body is
  complete where the megaphone used to cover it, and FOXY no longer
  covers the DUEL subtitle or the Cloud9 logo. Card preview sample
  initials are SKY/ACE/FOX/CLD/HYP/NIN per tier (demo/operator only).
- **Gamepad support with auto-detect (rev141):** two standard-mapping
  gamepads, one per coach (USB or Bluetooth, PC and Android). Plug a
  pad in and a small PAD P1/P2 CONNECTED popup confirms it (it fades by
  itself and never covers gameplay or the end-screen QR); unplug it and
  the UI falls back to keyboard/touch hints. PlayStation pads show
  square = RUSH, triangle = HOLD, circle = FAKE, cross = BEAT; Xbox /
  generic pads show X / Y / B / A. CALL also works on the d-pad
  (left/up/right); Arrow Dance is d-pad first, with face buttons,
  L2/L1/R1/R2 shoulders (left/up/down/right) and a left-stick flick as
  alternatives. Cross/A selects in menus, circle/B goes back, d-pad
  navigates, Start pauses/opens settings. The HOW TO PLAY screen has a
  GAMEPAD TUTORIAL box. Hints follow the last input each player used,
  so P1 on a pad and P2 on keyboard mix fine. Keyboard and touch are
  unchanged. The operator panel also has a **gamepad tester** (rev164)
  so staff can check both sticks before the event. Verified headless
  with mocked PS + Xbox pads (connect / disconnect mid-game, menu, CALL,
  BEAT, Arrow Dance shoulders): the gamepad logic is mock-tested, but a
  **physical stick has never been tested** — the builder has no pad, so
  no physical-pad claim is made.
- **Three beat styles — Classic Tap / Arrow Dance / Circle Drop:**
  Settings `BEAT STYLE: CLASSIC TAP / ARROW DANCE / CIRCLE DROP`
  (saved, or `?arrow=1` / `?circle=1` on PC / booth monitor; in booth
  mode staff set it from the operator panel). Classic Tap stays the
  default and is the only style on phones. Arrow Dance
  (rev135, mirrored in rev163): arrows (left / up / down / right) in
  four columns per lane with receptors on the yellow line; the two
  lanes are mirrored so they differ but stay fair. PC / booth monitor
  only (since rev180): P1 WASD vs P2 arrow keys. Phones cannot select
  Arrow Dance — portrait and landscape phones are forced to Classic
  Tap, including `?arrow=1` links, and the phone row reads PC ONLY. A wrong arrow in the window is
  WRONG (-60, combo breaks); golden notes stay golden. Circle Drop
  (rev162–rev164, official third style): coloured circles (red /
  yellow / green / blue, P2 mirrored) fall to ring receptors, with long
  holds to keep pressed and a distinct gold glow on golden notes;
  PC / booth monitor only (since rev180): P1 A / S / D / F vs
  P2 H / J / K / L. Phones cannot select Circle Drop — portrait and
  landscape phones are forced to Classic Tap, including `?circle=1`
  links, and the phone row reads PC ONLY. Earlier phone Arrow/Circle
  pads are superseded, not current.
- **Performance AUTO / FULL (rev177):** Settings `PERFORMANCE: AUTO`
  (default) keeps the adaptive behaviour below — weak phones get auto
  reduced motion and no decorative particles, crowd and spin wheel
  still move. `PERFORMANCE: FULL` is an explicit saved choice for a
  judge checking the game on a phone: full particles and effects are
  forced and the adaptive tier cannot lower it. Booth visitors see it
  locked `OPERATOR ONLY`; staff set it in the operator panel.
- **Adaptive performance:** the game watches its own frame rate and drops
  to a light mode on weak devices, so the beat stays on time even on a
  low-end phone. A 4-tap calibration in Settings measures audio latency.

## Controls

| | Calls | Beat |
|---|---|---|
| Player 1 (cyan) | A / S / D | F |
| Player 2 (magenta) | ← / ↑ / → | H |

- Touch: on-screen buttons (calls on top, big beat button below).
- Gamepad (rev141, one pad per coach, auto-detected): CALL square/X =
  RUSH, triangle/Y = HOLD, circle/B = FAKE (d-pad left/up/right too);
  BEAT cross/A; Arrow Dance d-pad, face buttons, L2/L1/R1/R2 or
  left-stick flick; menus cross/A select, circle/B back, d-pad
  navigate, Start pause/settings. Plug in over USB or pair Bluetooth
  (PC + Android); the PAD CONNECTED popup confirms the pad.
- Arrow Dance style (PC / booth monitor only): P1 beat = W / A / S / D,
  P2 beat = arrow keys. Phones always play Classic Tap.
- Circle Drop style (PC / booth monitor only): P1 beat = A / S / D / F,
  P2 beat = H / J / K / L (hold for long notes). Phones always play
  Classic Tap. Gamepad logic is mock-tested; a physical stick has
  never been tested.
- `Space` / `Enter`: start, skip, continue.
- `H`: how to play. `T`: change theme.

## Architecture

- **One file, no build step:** `index.html` is the whole game (Canvas 2D
  + WebAudio). `sw.js` is the service worker, `manifest.webmanifest` the
  PWA manifest, `card.html` the shareable coach card.
- **Game loop:** a single `requestAnimationFrame` loop drives states
  (attract → hint → name → call → beat → resolve → end) and the canvas
  renderer; notes are scheduled on `AudioContext.currentTime` and hits are
  judged with `performance.now()`.
- **Audio:** match music is synthesized live (25 chiptune songs in
  total — the 15 rev153 arcade tracks form the 5 EASY / 5 NORMAL /
  5 HARD decks, the 5 bouncy tracks and Drive / Groove / Hero / Night
  stay in the SONG picker, and the ORIGINAL track plays sudden death —
  square lead + bass + beatbox drums, scheduled in 20-beat
  chunks at the difficulty BPM);
  the menu track is the one embedded recording ("Chip Tune Beat" by
  lotsofsounds, CC0, not an original Ilham/Jolly track — see
  `CREDITS.md`), while the match chiptune is original WebAudio;
  FOXY's lines are embedded voice clips (83 blobs + menu track); all sound
  effects are synthesized. No audio files are fetched at runtime.
- **Data:** leaderboard, King of the Hill queue, the booth day board
  (a same-day results board, not a Daily mode), settings and
  streaks live in `localStorage` on the booth device — no server, no
  account. Clearing site data wipes the booth leaderboard.
- **Beat pads + FOXY crown (rev142, pads reworked rev169, PC-only
  rev180):** the pads are already visible during the CALL phase as a
  dimmed GET READY preview in the exact BEAT position, so fingers can
  get set before the beat starts (Classic Tap shows its BEAT button
  dimmed during CALL the same way). The rev169 phone Arrow/Circle pads
  were superseded in rev180: Arrow Dance and Circle Drop are now
  PC / booth-monitor only and phones (portrait and landscape, including
  `?arrow=1` / `?circle=1`) are forced to Classic Tap, with phone
  Settings/operator rows labelled PC ONLY and locked. On the winner end
  screen FOXY holds a small golden pixel crown in her free hand.
- **Booth hardening (rev143, operator safety rev158–rev161):** booth
  visitor Settings are locked `OPERATOR ONLY` for
  mode/beat/sound/CPU/theme/KOTH; pause, Settings and operator idle
  screens return to attract without clearing
  leaderboard/champion/queue; the operator panel owns MODE, BEAT STYLE
  (Classic Tap / Arrow Dance / Circle Drop) and THEME (disabled
  mid-match/end), custom English confirmation popups guard Clear
  Champion / Clear Leaderboard / Force End, KOTH queue removal is
  operator-only, the panel cannot be opened mid-match at all, and it
  holds the gamepad tester, the PERFORMANCE AUTO / FULL select
  and the manual fullscreen button; wake lock
  re-acquires after release or visibility return. FOXY's solo-CPU
  lost-CALL streak counter is fixed (rev143).
- **Service worker:** `index.html` is network-first (a new deploy lands on
  the next navigation while online, cached copy served offline);
  `card.html` is network-first too, cached under its stripped URL with
  `ignoreSearch`, so `card.html` matches the cached card with any query
  string — and with any `#c=...` fragment too (fragments are never sent to
  the server or the cache). The manifest is cache-first. Cache version:
  `rev189g`.
- **Deploy check (runbook):** install uses `cache.addAll`
  (all-or-nothing — if one asset 404s, the whole install fails silently
  and the old worker keeps serving the old game), so after every push
  verify all three URLs return 200:
  `curl -I https://ilhambuilds.github.io/hype-call/index.html`,
  `curl -I https://ilhambuilds.github.io/hype-call/card.html`,
  `curl -I https://ilhambuilds.github.io/hype-call/manifest.webmanifest`.
- **LOW mode:** automatic on weak devices (fewer particles, lighter
  audio) — the beat grid and timing windows never change. Since rev82
  the doodles stay visible in LOW mode too (lightweight crowd doodles
  and a background that refreshes at 2 fps instead of freezing).

## Tests (measured, not claimed)

Every version is verified in a real browser (headless Chromium) before it
ships. Latest numbers: rev190 verification in TESTING.md
(18–19 December 2026); the rev144–rev186 numbers below are the
16 December record. Rev190 is the current pushed build (see banner). Historically, rev186 was live
(index md5 `8c7b31cbe6cfe4c603148fdded753617`, version meta
`9.4.3-rev186`, service-worker cache rev189g, card.html rev140): rev185
brought the rev178–rev185 preview chain live at once, and rev186 adds
small polish only (glyph, title-spacing and favicon fixes; gameplay
unchanged). The rev144–rev185 checks below are the
preview-chain headless runs recorded in each revision's report; no new
check counts are claimed beyond those reports.

- **rev178 (audit fixes):** HOW TO PLAY can be skipped with keyboard or
  gamepad after 1 second; a solo CPU loss reads CPU WINS / TRY AGAIN and
  the leaderboard lists winners only, so 0-win entries are hidden; the
  FOXY bubble stays hidden during the wheel, reveal and end screens; on
  desktop the QR no longer covers REMATCH / CONTINUE.
- **rev179 (KOTH and booth hardening):** fixed a fatal KOTH bug where
  deleting a pending challenger could break the queue; Classic Tap spam
  was re-simulated (300 ms spam against EASY drops from 100% to 12% win
  rate); Arrow Dance HARD CPU is no longer inverted; a booth visitor
  cannot turn off the operator's PERFORMANCE FULL choice through reduce
  motion or by leaving kiosk fullscreen; attract queue overlap is 0;
  corrupt localStorage is sanitised instead of crashing; a full queue
  reads QUEUE FULL; the portrait board stays whole.
- **rev180 (Arrow/Circle PC-only):** attract and end-screen overlap is
  fixed in landscape and portrait; KOTH REMATCH is disabled while a
  champion or queue is live; long notes are slimmer in landscape;
  **Arrow Dance and Circle Drop are PC / booth-monitor only** — phones in
  portrait or landscape are forced to Classic Tap, including direct
  `?arrow=1` / `?circle=1` links, and phone Settings/operator rows label
  Arrow/Circle PC ONLY and stay locked. Phone Arrow/Circle pads from
  earlier revisions are superseded by rev180 and are not a current
  feature.
- **rev181 (FOXY voice):** FOXY's KOTH voice line is no longer cut off;
  the beat waits for her voice to finish.
- **rev182 (CSV and layout):** CSV rounds are always exported
  winner-first under a `rounds (winner first)` header, with older saved
  data migrated; black side columns in landscape are gone; the ARENA
  POSTER no longer covers FOXY.
- **rev183 (warmer chiptune):** match chiptune runs through a warmer
  5600 Hz filter, the octave sparkle is removed and the arp plays
  eighth notes; tempo is unchanged (EASY 100, NORMAL 120, HARD 140,
  sudden death 160 BPM).
- **rev184 (disco gate):** disco effects run only in PERFORMANCE FULL
  or full desktop booth mode; LOW / POTATO / reduce-motion / phone AUTO
  are clean from the first frame.
- **rev185 (playtest fixes and phone lag):** ARENA POSTER / ILH card
  text is no longer doubled, the PERFECT pop no longer shows behind the
  attract panels, and portrait NEXT DUEL is no longer cut off. The
  phone-lag cause was an oversized canvas DPR: phone AUTO/LOW now caps
  DPR at 1.0, disables shadowBlur and rebuilds the background at most
  30 times per second (4x CPU-throttled AUTO landscape: attract
  12.8 to 19.7 fps, beat 16.6 to 26.0 fps). PERFORMANCE FULL and PC are
  not reduced. Verified headless **115 pass, 0 fail, 0 JS errors**.
  Honest limits: headless is not a physical phone, gamepad evidence is
  mock-only with a physical stick untested, the QR card is a
  client-side souvenir rather than prize proof, playtesting is solo by
  Ilham, and there is no phone-controller mode.
- **rev177 (game):** Settings `PERFORMANCE: AUTO / FULL`
  so a judge can force full particles and effects on a phone; AUTO
  (default) keeps weak phones in auto reduced motion with particles
  off, FULL is an explicit saved choice (booth visitors locked
  OPERATOR ONLY, operator panel select). Verified headless weak-phone
  simulation, **60/60 PASS, 0 JS errors** (AUTO particles 0, FULL
  particles live, reload persists, back to AUTO safe; Classic / Arrow /
  Circle matches complete). Preview origin md5
  `928c180c59a7e7d9b31ef812b7b24a41`; the live file differs only by the
  rev177 version meta.
- **rev176 (game):** spin wheel keeps turning in reduced
  motion (the crowd already did since rev171) while heavy effects stay
  trimmed. Verified headless 390x844, **14/14 PASS, 0 JS errors**
  (reduce-motion on and off, wheel reaches CALL, match completes).
  Preview origin md5 `1f3377a545f3a34e4d5eec09f0095d90`; the live file
  differs only by the rev176 version meta.
- **rev175 (game):** Classic Tap escalating spam penalty (40 / 80 / 120,
  max 160, combo breaks, spam taps in the accuracy denominator; one
  honest early tap safe) plus the portrait neat pass (end win/lose,
  card/QR/leaderboard, pads, HUD, initials, attract — no overlap, fits
  390x693 too). Headless verified in the preview chain; physical-phone
  tap/haptic feel remains the builder's playtest.
- **rev174 (game):** slim long-note capsules, Arrow/Circle human early
  catch to 190 ms before the line as GOOD · EARLY (220 ms with call
  edge; Perfect and Classic unchanged; CPU gets no early window), CPU
  EASY genuinely easy. Verified headless 844x390, **16/16 PASS,
  0 JS errors**; beginner simulation EASY win rate 95.0% Classic /
  97.6% Arrow / 97.5% Circle.
- **rev170–rev173 (game):** landscape fix with manual-only fullscreen
  and weak-phone auto reduced motion (**28/28 PASS**); crowd keeps
  moving in reduced motion (**16/16 PASS**); landscape neat + satisfying
  tap (**23/23 PASS**); attract tap no longer starts initials, end
  landscape tidy, thick yellow line, bigger notes (**32/32 PASS**).
  All headless, **0 JS errors**.
- **rev169 (game):** phone-controller prototype (rev165–rev168) removed
  completely — no phone-controller menu, room QR, relay or websocket in
  the file — and Circle/Arrow phone pads aligned in a row exactly under
  their lanes (pad/lane centres identical, 0 px difference; those phone
  pads were later superseded by rev180 PC-only Arrow/Circle). Headless
  phone + desktop, all checks PASS after the solo rerun, **0 JS errors**.
- **rev162–rev164 (game):** Circle Drop prototype (**32/32 PASS**),
  mirrored Circle + mirrored Arrow Dance (**50/50 PASS**), coloured
  pads, distinct gold glow and operator gamepad tester (**65/65 PASS**).
  All headless, **0 JS errors**; gamepad checks are mocked pads, a
  physical stick has never been tested.
- **rev158–rev161 (game):** operator custom English confirmation popups
  (**34 checks PASS**), claim guard against Enter-spam duplication
  (**38 checks PASS**), operator-only KOTH queue removal
  (**18 checks PASS**), operator panel closed completely mid-match
  (**30 checks PASS**). All headless phone + desktop, **0 JS errors**,
  0 native dialogs.
- **rev153–rev157 (game):** 15 new chiptune tracks (**148 checks PASS**),
  end layout + phone audio/render performance (**160 checks PASS**), no
  decorative particles on phones (**168 checks PASS**), audit fixes
  (**186 checks PASS**), second audit pack + adaptive CPU Arrow HARD
  (**187 checks PASS** plus 21 capture checks). All **0 JS errors**.
- **rev149–rev152 (game):** QR offline fallback, offline arena-poster
  card for all named winners, design B final (**93 checks PASS** at
  rev151 and rev152, **0 JS errors**).
- **rev144–rev148 (game):** EARLY/LATE feedback, visual hierarchy,
  claim anti-mistap, polish and twist/booth audit fixes — each verified
  headless desktop + phone, **ALL PASS, 0 JS/page errors** in their
  reports.
- **rev143 (game, previous live):** booth Settings locked
  `OPERATOR ONLY`, pause/Settings/operator idle return to attract without
  clearing leaderboard/champion/queue, operator MODE/BEAT STYLE/THEME
  controls (disabled mid-match/end), wake-lock re-acquire, and the FOXY
  solo-CPU lost-CALL streak fix. Verified from a repo-shaped layout with
  `tests/verify-rev143-booth.mjs`,
  `tests/verify-rev143-operator-controls.mjs`,
  `tests/verify-fox-call-streak.mjs` and `tests/sim-booth-rev143.mjs`:
  booth/operator/standard/phone checks ALL PASS, FOXY streak checks ALL
  PASS (two lost CALLs reach `foxCallL=2` and show the bubble; win/draw
  reset correctly; two-player mode does not change the streak), and the
  booth simulation passed 18/18 checks across 32 simulated visitors
  (24 Quick Duel visitors + 8 KOTH queue visitors), **0 JS/page errors**.
  Screenshots are written to `tests/shots/` by the scripts.
  Service-worker cache rev143.
- **rev142 (game):** Arrow Dance portrait-phone pads become a compact
  d-pad cross, pads visible during CALL as a dimmed GET READY preview
  (input inactive until BEAT), FOXY holds a small golden crown on the
  winner end screen. Verified headless (phone + desktop, CALL preview,
  d-pad cross, multi-touch, crown), **0 JS errors**. Reproducible scripts:
  `tests/verify-rev142-call-preview.mjs` and
  `tests/verify-rev142-dpad-cross.mjs` (phone Arrow/Classic and desktop
  Arrow; CALL preview inactive until BEAT, phone BEAT pads 57x48 px,
  multi-touch active). Service-worker cache rev142.
- **rev141 (game):** two-gamepad support with auto-detect (PS/Xbox
  icon sets, PAD CONNECTED popup, keyboard/touch fallback hints),
  shoulder-button Arrow Dance (L2/L1/R1/R2), GAMEPAD TUTORIAL in
  HOW TO PLAY. Verified headless with mocked PS + Xbox pads,
  **0 JS errors**; physical pad not yet tested (builder has none).
  Service-worker cache rev141. Booth soak: 30/30 back-to-back
  sessions reached gameplay and reset cleanly to attract, 0 JS
  errors (see TESTING.md / VERIFICATION.md).
- **rev140 (game + card):** booth idle timeout (end/claim/name),
  standard end untimed, REMATCH blocked with a non-empty KOTH queue,
  NEXT DUEL cap, operator FORCE END with data intact, flattened
  brightness pulse, FOXY body/position fixes, card preview initials
  SKY/ACE/FOX/CLD/HYP/NIN. Verified headless, **0 JS errors**.
  Service-worker cache rev140.
- **rev138–rev139 (game):** initials crowd front/back row swap;
  theme animals replaced by theme objects; FOXY front-facing trailer
  rig with megaphone only on attract and a straight end-screen pose;
  heavy theme scenery stands still and floor reflections stop
  wobbling outside SUNSET. Verified headless attract, gameplay CALL,
  end/leaderboard, five themes and phone, **0 JS errors**.
  Service-worker cache rev139.
- **rev137 (game):** CRT scanline overlay removed; end-screen QR
  rebuilt with 4-module quiet zone, black-on-white integer modules and
  larger size. Verified headless desktop 1366 + phone 430x860,
  **0 JS errors**, and jsQR decoded the QR from full screenshots on
  both. Service-worker cache rev137.
- **rev136 (game):** PC CALL arrows for P2 (left = RUSH, up = HOLD,
  right = FAKE; J / K / L ignored in the call phase, pad labels and
  HOW TO PLAY updated, P1 A / S / D unchanged). Verified headless
  desktop 1366 booth with real keyboard events, **0 JS errors**.
  Service-worker cache rev136.
- **rev134–rev135 (game):** PC full visual performance (desktop
  width >= 1024 locked FULL, stage/hero/crowd lights persistent,
  attract title + FOXY no longer clipped; phones stay adaptive,
  `?low=1` override kept); Settings MODE switch booth/standard in one
  link, live without reload and saved; optional Arrow Dance beat
  style (identical arrow chart both lanes, WASD vs arrow keys on PC,
  four touch pads per coach on phone at the time (superseded by rev180
  PC-only Arrow/Circle; phones now Classic Tap only), wrong arrow =
  WRONG -60,
  Classic Tap default and regression-checked). Verified headless
  desktop 1920/1366 + phone, **0 JS errors**. Service-worker cache
  rev135.
- **rev130–rev133 (game):** Sonic-style attract choreography (elastic
  title drop, FOXY pop-up entrance, 120 BPM beat-synced pulse, speed
  lines on FULL/MEDIUM only, 3-pose FOXY idle cycle, pixel-wipe demo
  transition) and FOXY shouts "HYPE CALL!" on attract; all 27 active
  FOXY lines rewritten punchier and re-voiced (81 clips, 3 pitch
  variants, lip-sync re-measured); layered WebAudio SFX (combo pitch
  escalation, crowd cheer/gasp, card/call/golden/countdown micro-SFX,
  ±4% pitch jitter, music ducking under FOXY/HYPE BURST); expressive
  chiptune playback for the 25 tracks (velocity accents, delayed
  vibrato, stereo separation, 4-bar drum fills, groove swing — sudden
  death track untouched); arcade atmosphere (CALL-phase low-pass +
  tension tick, arena crowd murmur, coin-op start jingle, combo
  milestones, UPSET COMEBACK callouts); glowing BEAT UI (hit-line
  shockwaves, beveled arcade pads, lane equalizer, overdrive hype
  meter); pixel-art fire during HYPE BURST (capped 60 blocks/frame);
  CLOUD9 ARENA stage flags (Cloud9 x JetBrains, sharp full-res logos,
  no overlap with lanes/crowd). LOW/POTATO and Reduced Motion bypass
  the extra layers. Verified headless, **0 JS errors**.
- **rev129 (game + card):** WebStorm 2026.3.1 inspection pass (see Built
  with JetBrains): fixed the valid findings — implicit globals in `tbl()`,
  invalid `font:900 <size> inherit` shorthand x4 (claim/queue font now
  actually applies, computed 900/28px), deprecated `escape`/`unescape`
  replaced with TextEncoder/TextDecoder (QR payload byte-identical, old
  QR codes still read), plus small type/semicolon/regex/CSS cleanups.
  The 8 fixed inspection categories re-inspect at 0; mass style findings
  (== coercion, unused globals, var) were left untouched. Verified
  headless, **0 JS errors**.
- **rev128 (game + card):** Quick Duel winner claims initials before the
  QR (placeholder names never reach the leaderboard/card, streak is per
  person); CARD DEX on attract; operator PREVIEW CARDS + `card.html?demo=1`
  judge preview of all 6 tiers; rarity gates tightened — BOOTH CHAMPION
  needs a KOTH win, UNSTOPPABLE STREAK streak 5+, CLOUD NINE LEGEND HARD
  champion beating 7 challengers (streak 7+); BOOTH badge lettering fixed.
  Verified headless (claim/streak, legend gates, Card Dex, preview cards,
  print 170x266.8mm), **0 JS errors**.
- **rev127 (game):** Cloud9 emblem behind the gameplay — the solid
  circle no longer draws over the wheel panel or covers the ROUND
  label; it sits in the background layer (smaller, raised), visible
  in the banner gap during call/beat, and the phone pause button
  sits clear below it. Verified headless phone portrait
  (attract/wheel/call/beat/initials) + desktop, **0 JS errors**; see
  `rev127-verify.mjs` results in the worktree report.
- **rev126 (game):** Cloud9 centre emblem back in game — the blue
  circle with the Cloud9 logo now shows on attract (below the steps,
  behind the lanes so the lane frames, notes and 1UP/2UP labels draw
  over it), initials and gameplay (small, centre of the
  banner row, clear of the notes); mobile HUD tidy: pause button
  moved to the centre below the emblem so it no longer covers the
  2UP name, lanes start lower on phones so the Cloud9/JetBrains
  banners sit whole above the lanes, CROWD labels clamped inside
  the screen, combo and PRESS ANY BUTTON get dark backing pills,
  and the initials "Player 2 not here?" block moved down so it no
  longer covers the Cloud9 logo. Verified headless phone portrait
  (attract/call/beat/initials/end) + desktop, **0 JS errors**; see
  `rev126-verify.mjs` results in the worktree report.
- **rev125 (game + card):** audit-fix release — booth canvas/pad tap
  starts QUICK DUEL, one tap wakes the attract demo back to attract
  only, solo CPU BEAT pad locked, mystery-only wild labels only show
  in the mystery round, honest BPM labels (+10 BPM, sudden death 160),
  reveal hype counts storm/double/jackpot modifiers, keyboard R =
  REMATCH on the end screen (other keys still do nothing there),
  CONTINUE shows a waiting state during its 1.5 s guard, QUICK DUEL
  button cannot overflow a 375 px phone, KOTH queue attract no longer
  falls into the demo, booth steps read FIRST TO 2 (QUICK), and
  HUD/end/board/name overlaps got dark backing pills (emblem hidden
  during gameplay/end/board). Card: an invalid or empty card link now
  shows CARD LINK INVALID instead of a demo legendary card; valid
  payloads unchanged. Desktop end screen: the card QR sits beside
  CONTINUE (right column, clear of the JetBrains flag); phones keep
  the previous QR position. The Cloud9 logo is back inside the
  centre attract emblem on the CLOUD9 ARENA booth theme. Verified
  headless, **0 JS errors**; see `rev125-verify.mjs` results in the
  worktree report.
- **rev124 (game):** booth QUICK DUEL 1-tap start (first-to-2,
  COACH SKY vs COACH CLOUD) with ENTER NAMES / KOTH QUEUE keeping
  first-to-3; WT is dynamic so quick-duel rounds never leak into
  normal matches, and the end/leaderboard screen ignores random
  taps, keys and pad buttons — only CONTINUE or REMATCH leaves it.
  Verified headless: quick WT=2, names/normal WT=3, end screen
  unchanged after random taps/keys/pads, CONTINUE and REMATCH work,
  **0 JS errors**.
- **rev124 multi-touch stress audit (solo two-thumb, automated):**
  144 simultaneous P1+P2 touch pairs injected in one CDP touch batch
  each (390x844, 12 px touch radius, offsets across each button) —
  CALL **72/72 exact picks** (all 9 combos, handler delta median
  0.3 ms), rhythm BEAT **60/60 both players registered** (58/60
  pairs graded on both lanes; delta median 1.0 ms), dead-gap touches
  12/12 snap to the single nearest button and never register both
  players. CALL target 56.7 px min, BEAT 182 x 90.5 px. No stranger
  playtest is claimed; see `VERIFICATION.md` for method and numbers,
  **0 JS errors**.
- **card rev124 (coach card):** sky-blue CLOUD9 BOOTH
  EDITION pill badge, front/back footers fixed to one clean line each,
  and esports rarity titles (ROOKIE CALLER, TACTICAL COACH, CLUTCH
  MASTER, BOOTH CHAMPION, UNSTOPPABLE STREAK, CLOUD NINE LEGEND).
  Old payloads verified for all 6 rarities, QR/checksum/parsing
  unchanged, front = back on screen (480px + 360px) and in A4 print
  (170 x 266.8 mm, PDF bbox identical front/back), **0 JS errors**.
  Cache rev124.
- **rev123 (game):** CALL phase now shows a counter-triangle badge per
  player above the pads (RUSH → FAKE → HOLD → RUSH arrows, picked node
  highlighted, colorblind palette + shape glyphs, no pulse under reduced
  motion); new **CLOUD9 ARENA** theme (#00AEEF / white / #0A1628) is the
  starting theme in booth mode (26 themes total, shuffle after); 5 new
  Cloud9 situation cards (C9 OVERTIME MIRACLE, SKYLINE BARON STEAL,
  CLUTCH 1v4 RETAKE, REVERSE SWEEP MOMENTUM, CLOUD NINE LOCK-IN;
  56 cards total). Verified headless desktop + portrait + colorblind +
  booth, full match to end screen, **0 JS errors**. Cache rev123.
- **rev122 (game):** initials/KOTH confirm button now reads the flow:
  **OK** while entering initials, **PLAY** once the 3 initials are locked,
  **READY!** after PLAY is pressed (both players, solo and KOTH; the KOTH
  champion side starts at READY! and the challenger presses PLAY to join).
  READY! stays on screen ~900 ms before the match starts. Verified
  headless through the real buttons (2P + KOTH RID vs RAK), **0 JS
  errors**. Service-worker cache bumped to rev122.
- **rev121 (game):** CSV export now carries the operator EVENT NAME.
  Before rev121 the event name was saved (`hc_event`) and shown on the
  board screen and the card QR, but the CSV had no event column and a
  fixed `hypecall-booth.csv` filename. Now the CSV starts with
  `event`/`exported` metadata rows (so the event shows even with no
  matches played yet), both tables gain a leading `event` column with
  all previous columns unchanged after it, and the filename is
  `hypecall-booth-<event>.csv` (sanitised slug; plain
  `hypecall-booth.csv` when no event is set). Verified headless with a
  real download: event CLOUD9 → `hypecall-booth-cloud9.csv` containing
  `"event","CLOUD9"`, with and without match data, **0 JS errors**.
  Service-worker cache bumped to rev121.
- **rev120 (game):** the operator panel gains a dedicated **KOTH
  DIFFICULTY** control (EASY/NORMAL/HARD). Before rev120 the only
  difficulty select was labelled CPU DIFFICULTY and was disabled while
  KOTH was on, so the operator could not set the KOTH match difficulty
  without switching KOTH off first. The new control is always available
  to the operator, is saved (`hc_df`), and applies from the next KOTH
  match; the champion still cannot change it from player Settings.
  Verified headless with KOTH on and a reigning champion: operator set
  HARD → KOTH beat phase at 140 BPM, set EASY → 100 BPM, choice
  persisted across reload, player Settings CPU control stayed disabled,
  **0 JS errors**. Service-worker cache bumped to rev120.
- **rev119 (game):** the KOTH end screen (Top 5 leaderboard,
  debrief and card QR) no longer auto-advances on a timer — it stays
  until the player taps CONTINUE, so there is always time to scan the
  card QR (found in finger playtest: the old ~3 s auto-advance skipped
  past the QR). Verified headless: end screen held past 62 s in KOTH,
  normal and booth modes, tap CONTINUE advances correctly with and
  without a queue, **0 JS errors**. Service-worker cache bumped to rev119.
- **rev118 (coach card only; game stayed rev116):** rarity ladder
  on the rev117 card — winner borders cyan/pink/orange by difficulty,
  champion gold, top champion streak strong gold glow + pixel trophy
  FOXY, legendary holographic animated gold border + pixel crown +
  gradient background; back follows the rarity accents. Front and back
  exactly the same size on screen (DOM-measured identical at 480px and
  360px across all six rarities) and in print (A4, 170 x 266.8 mm each,
  one centred card per page, PDF bounding boxes identical). Six rarity
  variants rendered headless with **0 JS errors**; reduced-motion turns
  the legendary animation off. Service-worker cache bumped to rev118.
- **rev117 (coach card only; game stays rev116):** new card front —
  15 crowd characters packed group-selfie style in two stacked rows drawn
  with the game's own crowd code, small FOXY beside the initials
  (megaphone normally, short pixel trophy FOXY only for a top champion
  streak), pixel-sparkle background, photo frame + stats; pixel back with
  SCAN TO PLAY, short pixel trophy FOXY and QR. Four payload variants
  (winner EASY, champion NORMAL, top streak, legendary HARD) rendered
  headless with **0 JS errors** at 480px and 360px, photo upload and PNG
  download verified, card payload/checksum unchanged so old QR codes
  still open. Service-worker cache bumped to rev117.
- **rev116:** clearer HOW TO PLAY screen — four numbered English
  lines (CALL rock-paper-scissors, BEAT, HYPE, WIN) readable at 360×640
  and 1280×720, screenshot-verified with nothing clipped. **0 JS
  errors**; full NORMAL match won **3-0** through to the debrief at both
  sizes; LOW tier **0 particles and 0 spotlight sprites**; the diff vs
  rev115 is the HOW TO PLAY screen and the version string only.
- **rev115:** spectacle attract/arena effects (Claude rev113–rev114,
  verified before merging) plus the KOTH CPU-difficulty lock and a FOXY
  desktop position fix. **0 JS errors**; full NORMAL match won **3-0**
  through to the debrief at 360×640 and 1280×720; LOW/POTATO tiers
  measured **0 particles and 0 spotlight sprites** even through HYPE
  BURST; the difficulty lock was interaction-tested (locked in the
  operator panel and Settings while KOTH is on, unlocks and saves when
  KOTH is off). The builder finger-playtested the rev115 preview on his
  phone and approved the push.

- **rev112:** **0 JS errors**; full NORMAL match won **3-0** through
  to the debrief at 360×640 and 1280×720; SOLO without joining now records
  the leaderboard and renders a decodable card QR (audit F-3); KOTH
  auto-advances to the next challenger (~3 s, no tap); adaptive effects
  measured — weak-device profile 0 particles even during HYPE BURST,
  strong profile up to 150.
- **rev110:** **0 JS errors** across load, attract, initials, demo, beat,
  end screen and all toggles; full NORMAL match won **3-0** through to the
  debrief at 360×640 (ACC 89%), end screen reached at 1280×720; attract
  renders in CLOUD9/BRICK/SUNSET/ARCADE at both sizes.
- **rev111 (attract first-paint fix):** **0 JS errors**; full NORMAL match
  **3-0** to the debrief at 360×640 (ACC 99%) and 1280×720 (ACC 83%);
  first paint already shows FOXY + title (empty-background phase 0 ms
  headless, was 271–1,296 ms in rev110 under CPU throttling).
- **Honest caveat:** the spectacle effects cost frame time on strong
  devices (headless FULL-tier FPS measured ~24% lower than rev112;
  weak devices drop to LOW/POTATO and pay nothing). Headless numbers do
  not prove phone performance — the builder's finger playtest of the
  rev115 preview on his phone is the real-phone gate that approved the
  rev115 push (rev116 changes only the HOW TO PLAY screen), and a longer
  real-phone session is still the honest next check.

Earlier gates, rev28 era (7 December 2026):

- **Release gate, rev27:** **66/66 PASS**, 0 browser errors
  (`tests/probe-rev27.mjs`) — syntax 5/5, all 25 themes map to valid
  song indices, EASY/NORMAL roll the current theme's group, HARD + sudden
  death play the original pattern (true at rev27; HARD has rolled its own
  5-song deck since rev90, sudden death keeps the ORIGINAL track).
- **Regression, rev19:** **42/42 PASS** (`tests/probe-rev19.mjs`) —
  end screen waits for FOXY's line, per-difficulty BPM (100/120/140,
  sudden death 160), rematch cycle [28,26,27].
- **Menu music, rev21:** **38/38 PASS**
  (`tests/probe-rev21-menu-music.mjs`) — menu track plays on attract only
  after first-tap audio unlock, loops, stops in matches, resumes on
  attract, plays offline.
- **First-time hint, rev28 §2.2:** **7/7 PASS**
  (`tests/probe-2-2.mjs`) — hint shows before a new player's first match,
  tap skips into the match, flag saved, second match skips the hint.
- **Service worker, rev28 §2.7:** **13/13 PASS**
  (`tests/probe-2-7.mjs`) — `card.html` cached, served offline with a
  different query string (`ignoreSearch`), end-screen note visible.
- **Listen test, rev27 (10 songs then — the game has 25 since rev90):**
  all 10 render offline; RMS 0.0922–0.0945
  (spread 1.02×, comparable volumes); lead clearly audible (lead/rhythm
  RMS 0.240); peaks 1.017–1.158 with only 1–16 transient samples ≥0.999
  out of ~485k — no audible clipping.
- **Photosensitivity / flash rate, rev28 §2.1 (measured, not claimed):**
  max **1 bright flash in any rolling 1-second window** in every scene
  (attract idle 1, attract demo 1, full match 1, win screen 0) — target
  ≤3/sec met. Method: headless Chromium, frame-luminance sampling
  (~37 fps) over a full match + attract + win screen; 1 flash event in
  80.4 s of match play (+112% luminance jump at 18.5 s). The reduced-motion
  toggle (pause / settings, saved to localStorage) turns the effects off
  entirely. Script: `tests/gate-flash-rev27.mjs`.
- **Balance rebalanced, rev29 §2.4 (ilham approved 7 Dec):** the CALL
  bonus went +200 → +400 hype (one number, plus its two UI labels). A
  fresh 1,200 CPU-vs-CPU matches (400 per difficulty, 5,024 rounds)
  driven by the real game code: pooled, the higher-accuracy side wins
  75.9% of matches (was 80.2%) vs 73.3% for the side that wins more
  CALLs (was 64.7%); in the 394 matches where the two factors disagree,
  rhythm wins 51.8% vs 48.2% for the CALL — a coin flip, verdict
  BALANCED (was "RHYTHM DOMINATES"). Per difficulty: EASY 72.0% /
  81.1%, NORMAL 75.7% / 76.1%, HARD 80.2% / 62.5% (rhythm / CALL).
  HARD stays rhythm-leaning — structural at 140 BPM / ~90% CPU
  accuracy; pushing further would make EASY call-dominated, so the
  rebalance stops here. See `tests/gate-balance-rev29.mjs`.

How to run (needs Node 18+ and Playwright Chromium):

```sh
cd <repo>           # the game file is index.html at the root
npm i -D playwright
npx playwright install chromium

# historical rev142/rev143 regression checks (rev144-rev185 were
# verified in the preview chain; see the reports summarised above)
node tests/verify-fox-call-streak.mjs
node tests/verify-rev142-call-preview.mjs
node tests/verify-rev142-dpad-cross.mjs
node tests/verify-rev143-booth.mjs
node tests/verify-rev143-operator-controls.mjs
node tests/sim-booth-rev143.mjs

# historical gates (kept as the rev27/rev28 record)
node tests/probe-rev27.mjs        # historical release gate
node tests/probe-rev19.mjs        # historical regression
node tests/probe-rev21-menu-music.mjs
node tests/probe-2-2.mjs          # hint screen
node tests/probe-2-7.mjs          # service worker + end screen
```

The historical rev142/rev143 scripts import Playwright normally
(`import { chromium } from 'playwright'`), resolve `index.html` from the
repo root, and write screenshots under `tests/shots/`. Older historical
probes are documented separately in `tests/README.md`. Full match
playtests on a real phone are recorded in `docs/playtest/PLAYTEST.md`.

## Booth setup (one page)

1. Open `index.html` in Chrome — or the live link above. The game is a
   single self-contained HTML file: no install, no internet needed once
   loaded.
2. On a second monitor, open the same page with `?board=1` in the address
   bar. It shows the live Top 10 leaderboard and the current match status.
3. For the event floor, use `?booth=1`: QUICK DUEL is a 1-tap
   first-to-2 duel, ENTER NAMES / KOTH QUEUE is first-to-3.
4. **Operator panel:** tap the top-left corner 5 times quickly. In
   rev190 it holds MODE, BEAT STYLE (Classic Tap / Arrow Dance /
   Circle Drop) and THEME for staff (disabled during a match/end
   screen, and the panel cannot be opened mid-match at all), KOTH
   DIFFICULTY (EASY/NORMAL/HARD for King of the Hill matches,
   operator-only — the champion cannot change it from player Settings),
   CPU difficulty, King of the Hill on/off, operator-only KOTH queue
   removal, the gamepad tester, the manual FULLSCREEN button, and the
   booth controls, with custom English confirmation popups on Clear
   Champion / Clear Leaderboard / Force End. Visitor Settings in booth
   mode cannot change mode/beat/sound/CPU/theme/KOTH.
5. **Reset the champion:** only from the operator panel (deliberate — the
   public screen has no delete button, so a visitor cannot wipe the hill).
6. **Export results:** the operator panel downloads `hypecall-booth-<event>.csv`
   (initials, wins, best combo).
7. In booth mode the end/leaderboard/QR screen returns to attract after
   the operator JOIN / IDLE TIMEOUT (default 15s), with a STILL THERE
   warning in the last 8 seconds that never covers the QR; standard mode
   keeps the end screen untimed. **Do not clear site data on the booth
   device** — the KOTH leaderboard lives in localStorage.

## Honest limits

- **The QR coach card needs internet on the player's phone.** The QR
  encodes an absolute GitHub Pages URL, and the card opens on the
  player's own phone — not on the booth device. The booth service worker
  caches `card.html`, which helps only if that phone has loaded the card
  before. The end screen says so under the QR ("NEEDS INTERNET ON YOUR
  PHONE"), and every named winner also gets the offline arena-poster
  card on the same screen to photograph instead. The game itself plays
  fully offline. The card data itself is
  private: it travels in the URL fragment (`#c=...`, rev30), which the
  browser never sends to any server — only the page is fetched, never
  your stats.
- **The attract screen is silent until the first tap.** Browsers block
  audio before any user gesture; once tapped, the menu music starts.
  Every web game works this way — it is not a bug.
- **Reduced motion:** the toggle in pause / settings is saved, and weak
  phones switch it on automatically; the game does not follow the
  operating system's `prefers-reduced-motion` setting. The crowd and
  spin wheel keep moving in reduced motion by design, so the booth
  never looks frozen, while heavy effects stay off.
- **Gamepad is mock-tested only.** The gamepad logic (connect/disconnect,
  icons, CALL/BEAT/Arrow/Circle inputs, operator tester) is verified
  headless with mocked pads; a physical stick has never been tested.
- **No phone-controller mode.** The rev165–rev168 prototype was removed
  in rev169 and is not in rev190; both coaches play on the one booth
  screen with keyboard, touch or gamepad.
- **Arrow Dance and Circle Drop are PC / booth-monitor only (rev180).**
  Phones in portrait or landscape always play Classic Tap, including
  direct `?arrow=1` / `?circle=1` links; phone Settings/operator rows
  label Arrow/Circle PC ONLY and stay locked.
- **Headless is not a physical phone.** The rev185 phone-lag numbers
  come from 4x CPU-throttled headless Chromium, not Ilham's physical
  phone; real-device feel still needs his playtest. The QR coach card
  is a client-side souvenir, not prize proof.
- **No stranger-playtest claim.** Validation is solo two-thumb
  playtesting by the builder plus automated audits (1,200 simulated
  matches; rev124 multi-touch 144/144 in `VERIFICATION.md`). Impact
  numbers in the Devpost write-up are labelled design targets.
- **Small-screen cosmetics:** the 360×640 end screen, debrief and attract
  cards were re-laid-out and screenshot-verified in rev112. (The old MATCH
  STATS block was replaced by the DEBRIEF panel in rev86, so the old
  "CHAMPION x1 overlaps MATCH STATS" desktop issue no longer applies.)
- **Two-player vs CPU:** the end-screen headline and FOXY line differ by
  mode (rev25/rev26) — a 2-player win says "You're the winner!" with
  FOXY line 12; a CPU win keeps the [12,25] rotation.

## Originality

Every character, name and piece of artwork in HYPE CALL is original to
this project, and so is the match chiptune; the one exception is the
menu/trailer backsound credited below. **No Riot Games intellectual property is used:**
no League of Legends / Valorant / Team Liquid names, logos, characters or
assets appear in the game, the repo or the submission materials. "CLOUD9"
appears only as an arena theme name and in the "CLOUD9 VS CHALLENGER"
preset — the Cloud9 x JetBrains hackathon's own branding for a free event
game, with all sprites drawn in-house. FOXY is an original mascot (orange
fox, pink cap, cyan-pink tracksuit). All match music is original chiptune synthesized live by
WebAudio code; the single recorded track is the menu/trailer backsound
"Chip Tune Beat" by lotsofsounds (CC0), which is not an original
Ilham/Jolly track and is credited in `CREDITS.md`. No code or assets were copied from another game.

## Built with JetBrains

- **JetBrains Junie (AI coding agent)** built the game from v7.4 through
  rev13 — polish passes, King of the Hill, Hype Burst, the FOXY redraw,
  performance fixes, attract mode, KOTH hardening and FOXY lines 13–27
  (line 28 came later, in rev16, built directly).
  The evidence (task briefs, logs, screenshots) is preserved in
  `.junie/` — 17 briefs + 3 build reports (20 files) plus verification runs.
- **Honest note:** Junie's quota ran out on 5 December 2026, so revisions
  rev14–rev28 were built directly, without Junie, and verified the same
  way in a real browser. That includes the wild card / mystery round /
  FOXY challenge (rev15), the service-worker fix (rev20), the menu music
  (rev21), the chiptune systems (rev24–rev27) and the rev28 fixes in this
  release (hint screen, song renames, menu-track re-encode, card caching,
  dead-code cleanup). See `docs/JETBRAINS_WORKFLOW.md` for the full
  timeline and concrete examples.
- **After rev28 (rev29–rev129):** that stretch ended at game rev129 with
  coach card rev129, built on a new
  Claude v10 base file (6,103 lines) with 4,048 lines of dead code removed
  (rev110); rev111 fixed the attract first paint; rev112 fixed the audit
  findings (SOLO leaderboard/QR, 360px layouts, KOTH auto-advance) and made
  particle effects device-adaptive; rev113–rev114 added the arena
  spectacle layer (built by Claude from a written brief, verified
  independently before merging); rev115 locked the CPU difficulty control
  while KOTH is on and nudged FOXY clear of the JetBrains flag on desktop;
  rev116 rewrote the HOW TO PLAY screen as four numbered English lines so
  booth spectators get the loop in seconds; rev119 removed the timer
  from the KOTH end/leaderboard/QR screen; rev120 added the operator
  KOTH DIFFICULTY control; rev121 put the event name into the CSV export;
  rev122 made the initials/KOTH button read OK → PLAY → READY!; rev123
  added the CALL counter-triangle, the CLOUD9 ARENA booth theme (26
  themes) and 5 Cloud9 situation cards (56 total); card rev124 gave the
  coach card its CLOUD9 BOOTH EDITION badge and esports rarity titles;
  rev124 added the booth QUICK DUEL 1-tap start (COACH SKY vs COACH
  CLOUD, first-to-2; names/KOTH stay first-to-3) and made the end
  screen leave only via CONTINUE or REMATCH; rev125 fixed every
  medium/low finding from the rev124 full audit (booth tap flow, demo
  wake tap, invalid card payload, CPU pad lock, HUD overlaps); rev126 restored the
  Cloud9 centre emblem during gameplay and tidied the mobile HUD
  (pause, banners, CROWD/combo pills, initials spacing); rev127 moved
  the emblem behind the gameplay panels so it never covers ROUND;
  rev128 added the Quick Duel initials claim, Card Dex, judge card
  preview and the tightened rarity gates (Legend = HARD champion,
  7 challengers beaten); rev129 is the WebStorm inspection fix pass
  described below.
  Junie's quota has stayed out since 5 December 2026 (~22:44 WIB), so
  rev29–rev129 were built directly by Muse (my agent AI), with Claude
  reviewing and polishing the code — no Junie build has run since rev13.
  In one line: Built with Claude and JetBrains Junie — and finished with
  my agent AI, Muse.
- **Rev130–rev186:** built the same honest way — directly by Muse with
  Claude reviewing/polishing, verified headless per revision and
  playtested solo by the builder on his phone; Junie quota stayed out,
  so no Junie build is claimed for this stretch, and WebStorm inspection
  (from rev129, below) is the JetBrains IDE evidence.
- **Rev188–rev190:** Ilham polished rev188 through rev189b–rev189f with
  the AI bot inside Bash.tv; Muse inspected that chain and shipped
  rev189g live, then built the rev190 preview directly. No Junie or
  WebStorm build is claimed for rev189g/rev190. Rev189g is the current
  live build, rev190 index pushed, docs sync pending; card.html stays rev140.
- **Claude (Anthropic)** was the AI pair-programmer for the early builds
  (v1–v7.3) and a reviewer afterwards — and it still helps polish the code
  whenever Junie's quota runs out.
- **JetBrains WebStorm (from rev129):** WebStorm 2026.3.1, activated
  with the builder's All Products Pack licence, opened the rev128
  project (the IDE-generated `.idea/` — `.gitignore`,
  `hype-call-webstorm.iml`, `modules.xml`, no `workspace.xml` — is
  committed in this repo). Its headless code inspection
  (`inspect.sh`, Default profile; code-insight limit raised so the
  3.86 MB single file is fully analysed) reported 2,501 findings on
  rev128, mostly style. The valid ones were fixed as rev129 (implicit
  globals, invalid font shorthand, deprecated escape/unescape, small
  type cleanups — see Tests); the 8 fixed categories re-inspect at 0.
  Honest scope: WebStorm was used for inspection + those fixes from
  rev129 on; before that the JetBrains-side work ran through the Junie
  CLI only. JetBrains Air was not used.
- Every version is verified in a real browser (full match lifecycle, CPU
  accuracy bands, live audio) before it ships; versions through rev28
  were also playtested on a real phone, and the builder
  finger-playtested the rev115 preview on his phone before that push. Everything else is
  vanilla: one HTML file, Canvas 2D, and
  WebAudio. No frameworks, no external assets, no copied code.

## What changed in rev28 (7 December 2026)

- **First-time hint screen + rotating how-to captions** (fix-plan 2.2):
  a skippable hint before a new player's first match; the attract screen
  cycles the 4 how-to lines every 3.5 s.
- **5 match songs renamed** (fix-plan 2.3): Sunny Meadow → Practice Room,
  Honey Bounce → Warmup Rush, Pollen Pop → Lobby Loop, Buzzing Fields →
  Clutch Time, Sunflower Dance → After Party. Labels only; order and
  theme mapping unchanged.
- **Menu track re-encoded** (fix-plan 2.6): mono 64 kbps → mono 32 kbps
  (917,673 → 458,937 bytes). File shrank 4,504,884 → 3,894,124 bytes
  (-13.5%). Listen comparison: RMS within ~5% per segment, no clearly
  audible loss.
- **card.html cached + honest end-screen note** (fix-plan 2.7): the
  service worker caches `card.html` with `ignoreSearch`; the end screen
  now says "NEEDS INTERNET ON YOUR PHONE" under the QR.
- **Stale cleanup:** deleted 3 dead functions (`bpop`, `streakGet`,
  `dBubble` — verified 1 reference each, never called). No behaviour
  change.
- **Balance rebalanced** (fix-plan 2.4, rev29): CALL bonus +200 → +400
  hype — see Tests above.
- **HARD now rolls its own 5-song deck** (rev90: Rampage, Dreadnought,
  Champion, Swagger, Stalker); sudden death still plays the ORIGINAL
  track.

## Revision history (short)

- **rev188–rev190 + card rev140** (18–19 Dec 2026, rev189g, rev190 index pushed): rev188 polished through rev189b–rev189f with the AI bot inside Bash.tv (doodle crowd, splash FOXY, glowing/smooth Classic notes), rev189g FOXY sad → point → motivating wave pose lock on CPU loss plus portrait poster/QR and landscape tutorial layout (live, gameplay/BPM/scoring/storage unchanged from rev189f); rev190 celah/audit fixes, HARD portrait note spacing, operator-panel scroll/comment-leak fixes, FOXY point-wave-point loop and GAME OVER title on CPU loss, pure sudden-death chiptune rhythm for the 10 EASY/NORMAL songs at unchanged BPM (preview, not pushed yet — see banner). Numbering note: the abandoned 17 Dec rev187–rev207 crowd/mouth previews are a separate preview chain and never went live; this rev188–rev190 chain is the live line.
- **rev178–rev186 + card rev140** (16 Dec 2026): rev178 audit
  fixes (HOW TO PLAY keyboard/gamepad skip after 1 s, solo CPU loss
  CPU WINS / TRY AGAIN, winners-only leaderboard, FOXY bubble hidden on
  wheel/reveal/end, desktop QR clear of REMATCH/CONTINUE); rev179 KOTH
  pending-challenger delete fix, Classic spam re-simulation (300 ms spam
  vs EASY 100% to 12%), Arrow HARD CPU no longer inverted, visitor
  cannot undo operator PERFORMANCE FULL, attract queue overlap 0,
  corrupt localStorage sanitised, QUEUE FULL, portrait board whole;
  rev180 attract/end overlap fixed, KOTH rematch disabled while
  champion/queue live, slimmer landscape long notes, Arrow Dance and
  Circle Drop PC / booth-monitor only with phones forced to Classic Tap;
  rev181 FOXY KOTH voice not cut off, beat waits for voice; rev182
  winner-first CSV rounds with old-data migration, no black landscape
  side columns, ARENA POSTER clear of FOXY; rev183 warmer chiptune
  (5600 Hz filter, no octave sparkle, eighth-note arp, BPM unchanged);
  rev184 disco only in PERFORMANCE FULL / full desktop booth, clean
  from frame one otherwise; rev185 card text not doubled, no PERFECT
  behind attract panels, portrait NEXT DUEL whole, phone AUTO/LOW DPR
  cap 1.0 with shadowBlur off and background rebuild at most 30/s
  (throttled AUTO landscape attract 12.8 to 19.7 fps, beat 16.6 to
  26.0 fps; FULL/PC not reduced), 115 pass 0 fail 0 JS errors headless;
  rev186 small polish only (MORE + / MENU - glyphs, desktop title
  spacing clear of the JetBrains badge, inline SVG favicon, 0 console
  errors; gameplay unchanged). Service-worker cache rev189g; card.html
  rev140 unchanged.
- **rev144–rev177 + card rev140** (14–15 Dec 2026): rev144
  EARLY/LATE feedback; rev145 visual hierarchy; rev146 claim anti-mistap;
  rev147–rev148 polish/audit; rev149–rev152 offline arena-poster photo
  card design B for all named winners; rev153 15 new chiptune tracks
  (25 patterns in total); rev154–rev155 phone audio/perf; rev156–rev157
  audit fixes + adaptive CPU Arrow HARD; rev158 operator English
  confirmation popups; rev159 claim guard anti Enter-spam; rev160
  operator-only KOTH queue removal; rev161 operator panel closed
  mid-match; rev162–rev164 Circle Drop official third beat style,
  mirrored Arrow Dance, coloured pads, gold glow, gamepad tester;
  rev165–rev168 phone-controller prototype, removed in rev169 (pads
  aligned under lanes); rev170 landscape + manual fullscreen + weak-phone
  auto reduced motion; rev171 crowd alive in reduced motion; rev172
  landscape neat + tap feel; rev173 attract tap guard, thick yellow
  line, bigger notes; rev174 slim long notes, 190 ms early catch,
  CPU EASY genuinely easy; rev175 Classic spam penalty + portrait neat;
  rev176 spin wheel alive in reduced motion; rev177 PERFORMANCE
  AUTO / FULL judge toggle. Service-worker cache rev177;
  card.html rev140 unchanged.

- **rev130–rev143 + card rev140** (12–14 Dec 2026): rev130 Sonic-style
  attract + FOXY shout + 27 lines re-voiced; rev131 expressive
  chiptune + arcade atmosphere; rev132 glowing BEAT UI; rev133 pixel
  fire HYPE BURST + CLOUD9 ARENA stage flags; rev134 PC full visual
  performance + Settings booth/standard switch in one link; rev135
  optional Arrow Dance beat style (Classic Tap stays default); rev136
  PC CALL arrows for P2 (left/up/right, J / K / L retired in call);
  rev137 removes the CRT scanline overlay and rebuilds the QR
  (4-module quiet zone, black-on-white, larger) so phones can scan it;
  rev138 swaps initials crowd rows and replaces theme animals with
  theme objects; rev139 gives FOXY the front-facing trailer rig
  (megaphone only on attract, straight end-screen pose) and keeps
  heavy theme scenery perfectly still; rev140 makes the booth queue
  safe to leave running (booth idle timeout with STILL THERE warning,
  REMATCH hidden while the KOTH queue is not empty, operator FORCE
  END), evens out the screen brightness pulse, completes FOXY's body
  where the megaphone used to cover it and moves FOXY so it no longer
  covers the DUEL subtitle or the Cloud9 logo, and gives the card
  preview per-tier sample initials (SKY/ACE/FOX/CLD/HYP/NIN);
  rev141 adds two-gamepad support with auto-detect (PS/Xbox icons,
  PAD CONNECTED popup, keyboard/touch fallback), shoulder-button
  Arrow Dance and a GAMEPAD TUTORIAL in HOW TO PLAY; rev142 makes the
  Arrow Dance phone pads a compact d-pad cross, shows the pads during
  CALL as a GET READY preview so fingers can prepare, and gives FOXY a
  small golden crown to hold on the winner end screen; rev143 locks
  booth visitor Settings, returns idle pause/Settings/operator screens
  to attract, moves MODE/BEAT STYLE/THEME to the operator panel,
  re-acquires wake lock, and fixes FOXY's solo-CPU lost-CALL streak
  line. Service-worker cache rev143.
- **rev29–rev129 + card rev129** (7–12 Dec 2026): balance re-measured (rev29: 1,200
  CPU-vs-CPU matches, 5,024 rounds); debrief panel (rev86); rev110 —
  Claude v10 base + dead-code cleanup (4,048 lines removed); rev111
  attract first-paint fix; rev112 audit fixes + device-adaptive effects;
  rev113–rev114 arena spectacle (Claude, verified before merging);
  rev115 KOTH CPU-difficulty lock + FOXY desktop fix; rev116 clearer
  HOW TO PLAY screen; rev117–rev118 coach-card redesign + rarity;
  rev119 KOTH end screen without a timer; rev120 operator KOTH
  DIFFICULTY control; rev121 CSV event name; rev122 initials/KOTH
  OK → PLAY → READY! button; rev123 CALL counter-triangle + CLOUD9
  ARENA booth theme + 5 Cloud9 cards; rev124 booth QUICK DUEL 1-tap
  start + end screen CONTINUE/REMATCH only; rev125 audit fixes;
  card rev124 CLOUD9 BOOTH EDITION badge + esports rarity titles;
  card rev125 invalid-link error screen; rev126 Cloud9 centre
  emblem in game + mobile HUD tidy + initials Player 2 block
  lowered; rev127 emblem behind gameplay panels, ROUND clear; rev128 Quick Duel
  initials claim + Card Dex + preview cards + rarity gates; rev129
  WebStorm inspection fixes + `.idea/` committed. Built directly by
  Muse with Claude polishing; Junie quota out throughout.
- **rev27** (7 Dec 2026): 4 new chiptunes (Drive, Groove, Hero, Night),
  all 25 themes mapped to a vibe group, clearer trumpet lead (gain
  .07 → .12, same music1 lead sound).
- **rev26** (7 Dec 2026): 2-player win headline fixed ("You're the
  winner!"); 5 bouncy chiptune patterns for EASY/NORMAL; original music1
  kept for HARD + sudden death.
- **rev25** (7 Dec 2026): 2-player end-screen FOXY line fixed (line 12
  exactly on a win; line 28 moves to round 1 of the rematch).
- **rev24** (7 Dec 2026): 20 synthesized chiptune patterns, recorded
  tracks deleted.
- **rev23** (6 Dec 2026): 5 rotating recorded tracks — rejected in
  playtest, replaced by rev24.
- **rev22** (6 Dec 2026): per-difficulty recorded tracks — superseded.
- **rev21** (6 Dec 2026): "Chip Tune Beat" by lotsofsounds (CC0) menu
  music on attract.
- **rev20** (6 Dec 2026): service worker network-first so new deploys
  reach cached phones.
- **rev19** (6 Dec 2026): end screen waits for FOXY's line; per-difficulty
  BPM 100/120/140; rematch rolling cycle [28,26,27].
- **rev14–rev18** (5–6 Dec 2026): review fixes, wild card / mystery round /
  FOXY challenge, FOXY line 28, fireworks only on a human win, line-28
  weighting.
- **v7.4–rev13:** built with Junie (see `.junie/`). **v1–v7.3:** built
  with Claude. Earlier history: `RELEASE-NOTES-DRAFT.md`.

## Fonts

Press Start 2P (the pixel font, embedded as base64 woff2 in `index.html`
and used by the coach card too), under the SIL Open Font License 1.1 —
see `CREDITS.md`. (Patrick Hand and Archivo Black were used in earlier
versions and are gone from v9.3.0.)

## License

MIT — see `LICENSE`.
