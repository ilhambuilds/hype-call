# HYPE CALL

**Two coaches. One beat. First to three rounds.**

HYPE CALL is a 2-player esports beat duel built for the event floor: two
coaches face off in short rounds of tactical calls (rock-paper-scissors)
and rhythm taps. A full match lasts 60–100 seconds, resets cleanly between
players, and keeps a local leaderboard for the booth.

Built for **Cloud9 x JetBrains: Sky's The Limit Hackathon 2026 — Category 3,
Event Mini Game**.

- ▶️ **Play Standard Mode:** https://ilhambuilds.github.io/hype-call/
- 🎪 **Play Booth Mode (1-tap QUICK DUEL):** https://ilhambuilds.github.io/hype-call/?booth=1
- 📺 **Second-monitor leaderboard:** https://ilhambuilds.github.io/hype-call/?board=1
- 🛠️ **Operator panel:** open Booth Mode, then tap the top-left corner 5 times quickly
- 🎬 **Demo trailer:** https://youtu.be/rPvB1E7mz8Q
- 🤖 **AI Workflow Story:** https://youtu.be/iFzL-fE51-0

![HYPE CALL rev127 booth attract screen with 1-tap QUICK DUEL](docs/screenshots/rev127-booth-attract.png)

| ![rev127 CALL phase with counter-triangle badge](docs/screenshots/rev127-call.png) | ![rev127 BEAT phase](docs/screenshots/rev127-beat.png) | ![rev127 second-monitor leaderboard](docs/screenshots/rev127-board.png) |
|---|---|---|
| CALL phase (rev127) | BEAT phase (rev127) | Leaderboard board (rev127) |

Screenshots above are real gameplay captured from the rev127 build
(12 December 2026, index md5 `29932c2256c94db8ab3557bd3b725a8b`); rev143 keeps that look and adds the rev130-143 polish below (rev128 added
the Card Dex, rarity gates and Quick Duel initials claim; rev129 is a
WebStorm-inspection fix pass, see Built with JetBrains)
below: the booth
attract screen with 1-tap QUICK DUEL, a CALL phase with the counter-triangle
badge on the CLOUD9 ARENA theme, the BEAT phase, and the second-monitor
leaderboard. Earlier rev115 captures remain in `docs/` as history.

## Play in under 10 seconds

1. Open **https://ilhambuilds.github.io/hype-call/** — no install, no
   account, no download.
2. Tap PLAY, type your 3-letter arcade initials.
3. Pick a CALL — RUSH, FAKE or HOLD — then tap the beat button exactly on
   the yellow line.
4. Win 3 rounds to become Coach of the Booth.

Current live build: **v9.4.3 rev143** (game) + coach card **rev140** —
one self-contained HTML file, about **3.9 MB**, plus `sw.js`
(service-worker cache **rev143**), `manifest.webmanifest` and `card.html`
(~362 KB). The public live links above serve rev143. Once loaded it needs
no internet to play.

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
   120 BPM, HARD 140 BPM (sudden death 160 BPM). Tap the beat button
   exactly on the line:
   - **Perfect (±45 ms): 100 hype** (60 ms with the call edge)
   - **Good (±90 ms): 50 hype** (120 ms with the call edge)
   - **Miss:** breaks your combo. Combos multiply hype (x1 / x2 / x3).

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
- **AI coach** with three difficulty levels — EASY (~50% tap accuracy),
  NORMAL (~73%), HARD (~90%) — and it adapts: it learns your favourite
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
- **25 synthesized chiptune patterns** (WebAudio, no audio files), tempo
  set by difficulty. EASY, NORMAL and HARD each roll their own 5-song deck
  from a shuffled deck (a different pattern each round); sudden death keeps
  the ORIGINAL track. The pause-menu SONG picker (AUTO + 25 entries)
  overrides everything. Menu / attract music is the
  CC0 track "Chip Tune Beat" — see `CREDITS.md`.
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
- **Coach card (`card.html`, ~362 KB, self-contained, rev129):** after a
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
  centred per page. The rev129 card carries a sky-blue **CLOUD9 BOOTH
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
  localStorage) turns off screen shake, flames, particles, background
  animation and the burst flash. Gameplay and score are unchanged.
- **Offline:** a service worker + manifest cache the game after the first
  load — the single file makes zero network requests while playing.
  `card.html` is cached too (service-worker cache rev143; index.html +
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
  leaderboard, champion or queue. Fullscreen and wake lock, starting
  on the CLOUD9 ARENA theme. **Board mode** (`?board=1`): live Top 10 on a second monitor.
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
- **CSV export** (`hypecall-booth-<event>.csv`) of booth results from the operator
  panel, with the event name in the filename, in metadata rows and in a
  leading `event` column on both tables.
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
  unchanged. Verified headless with mocked PS + Xbox pads (connect /
  disconnect mid-game, menu, CALL, BEAT, Arrow Dance shoulders);
  physical-pad playtest is still pending — the builder has no pad.
- **Arrow Dance beat style (rev135, optional):** Settings
  `BEAT STYLE: CLASSIC TAP / ARROW DANCE` (saved, or `?arrow=1`).
  Classic Tap stays the default. In Arrow Dance the BEAT notes become
  arrows (left / up / down / right) in four columns per lane with
  receptors on the yellow line; both coaches get the identical arrow
  chart, so it stays fair. PC: P1 WASD vs P2 arrow keys; phone: four
  arrow pads per coach, multi-touch. A wrong arrow in the window is
  WRONG (-60, combo breaks); golden notes stay golden.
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
- Arrow Dance style (rev135): P1 beat = W / A / S / D, P2 beat =
  arrow keys; on touch, four arrow pads per coach.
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
- **Audio:** match music is synthesized live (25 chiptune songs — 5 EASY,
  5 NORMAL, 5 HARD and 9 esports, plus the ORIGINAL track for sudden
  death — square lead + bass + beatbox drums, scheduled in 20-beat
  chunks at the difficulty BPM);
  the menu track is the one embedded recording (CC0, see `CREDITS.md`);
  FOXY's lines are embedded voice clips (83 blobs + menu track); all sound
  effects are synthesized. No audio files are fetched at runtime.
- **Data:** leaderboard, King of the Hill queue, the booth day board
  (a same-day results board, not a Daily mode), settings and
  streaks live in `localStorage` on the booth device — no server, no
  account. Clearing site data wipes the booth leaderboard.
- **Arrow Dance pads on phones + FOXY crown (rev142):** on portrait
  phones the four Arrow Dance pads per coach now form a compact d-pad
  cross (up on top, down below, left/right at the sides) instead of
  four tall narrow strips, and the pads are already visible during the
  CALL phase as a dimmed GET READY preview in the exact BEAT position,
  so fingers can get set before the beat starts (Classic Tap shows its
  BEAT button dimmed during CALL the same way). On the winner end
  screen FOXY holds a small golden pixel crown in her free hand.
- **Booth hardening (rev143):** booth visitor Settings
  are locked `OPERATOR ONLY` for mode/beat/sound/CPU/theme/KOTH; pause,
  Settings and operator idle screens return to attract without clearing
  leaderboard/champion/queue; the operator panel owns MODE, BEAT STYLE and
  THEME (disabled mid-match/end); wake lock re-acquires after release or
  visibility return. FOXY's solo-CPU lost-CALL streak counter is fixed.
- **Service worker:** `index.html` is network-first (a new deploy lands on
  the next navigation while online, cached copy served offline);
  `card.html` is network-first too, cached under its stripped URL with
  `ignoreSearch`, so `card.html` matches the cached card with any query
  string — and with any `#c=...` fragment too (fragments are never sent to
  the server or the cache). The manifest is cache-first. Cache version:
  `rev143`.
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
ships. Latest numbers, rev110–rev143 + card rev140 (14 December 2026).
Rev143 is the current public live build.

- **rev143 (game, current live):** booth Settings locked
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
  four touch pads per coach on phone, wrong arrow = WRONG -60,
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

# current rev142/rev143 checks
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

The current rev142/rev143 scripts import Playwright normally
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
4. **Operator panel:** tap the top-left corner 5 times quickly. In the
   rev143 it holds MODE, BEAT STYLE and THEME for staff
   (disabled during a match/end screen), KOTH DIFFICULTY
   (EASY/NORMAL/HARD for King of the Hill matches, operator-only — the
   champion cannot change it from player Settings), CPU difficulty, King
   of the Hill on/off, and the booth controls. Visitor Settings in booth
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
  PHONE"). The game itself plays fully offline. The card data itself is
  private: it travels in the URL fragment (`#c=...`, rev30), which the
  browser never sends to any server — only the page is fetched, never
  your stats.
- **The attract screen is silent until the first tap.** Browsers block
  audio before any user gesture; once tapped, the menu music starts.
  Every web game works this way — it is not a bug.
- **Reduced motion is a manual toggle, not automatic.** The game does not
  follow the operating system's `prefers-reduced-motion` setting (a
  project decision); the player turns it on in pause / settings and the
  choice is saved.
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

Every character, name, piece of artwork and line of music in HYPE CALL is
original to this project. **No Riot Games intellectual property is used:**
no League of Legends / Valorant / Team Liquid names, logos, characters or
assets appear in the game, the repo or the submission materials. "CLOUD9"
appears only as an arena theme name and in the "CLOUD9 VS CHALLENGER"
preset — the Cloud9 x JetBrains hackathon's own branding for a free event
game, with all sprites drawn in-house. FOXY is an original mascot (orange
fox, pink cap, cyan-pink tracksuit). All match music is synthesized by
code; the single recorded track is the CC0 menu song credited in
`CREDITS.md`. No code or assets were copied from another game.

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
- **After rev28 (rev29–rev129):** the live game is rev129 with coach
  card rev129, built on a new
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
- **rev21** (6 Dec 2026): "Chip Tune Beat" (CC0) menu music on attract.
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
