# Release notes draft — HYPE CALL v9.4.7 rev190 (DRAFT ONLY, do not publish yet)

> **Update 19 December 2026 — rev190 live — docs, videos and Devpost synced:** game
> **v9.4.7 rev190** (pushed index md5
> `8f84e1e9de5c1bacf4d93713dcc03909`, version meta
> `9.4.7-rev190`, 4,759,137 bytes; commit `2e6e85c0`) + coach card rev140
> unchanged. This rev190 is the 18 December chain built on rev189g
> (celah/audit fixes, HARD portrait note spacing, operator-panel scroll
> and comment-leak fixes, FOXY point-wave-point loop and GAME OVER title
> on CPU loss, and pure sudden-death chiptune rhythm for the 10 EASY /
> NORMAL songs at unchanged 100 / 120 BPM) — it is **not** the abandoned
> 17 December rev190 FOXY-speaking preview. The public live build is
> now rev190; these docs, the rev190 screenshots, the public HD
> rev190 trailer / AI Workflow videos and the Devpost page are synced.
> The service-worker cache is rev190.
> Live-site verification:
> game and sw.js checked 19 December 2026. Honest
> limits: headless/solo playtest only; physical Infinix lag, real QR
> camera scan, two-phone hotspot, booth monitor and physical gamepad
> still unproven. The public HD rev190 trailer / AI Workflow Story
> links below are the current cuts; the older rev189g cuts are unlisted.
> Trailer: https://youtu.be/fT1UCJBCwIM — Workflow: https://youtu.be/mPN0CvgLuqQ.
>

> **Archive — Update 18 December 2026 — rev189g (superseded by rev190):** game **v9.4.4 rev189g** (index md5 `89046c223f397bd4575c0ab78889a70c`, version meta `9.4.4-rev189g`, service-worker cache rev189g) + coach card rev140 unchanged. Basis: Ilham's rev188 polished through rev189b–rev189f with the AI bot inside Bash.tv (doodle crowd, splash FOXY, glowing/smooth notes), then rev189g inspection/fixes with Muse outside Bash.tv (FOXY sad → point → motivating wave pose locked on CPU loss, portrait arena-poster/QR layout, landscape tutorial placement). Gameplay/BPM/scoring/storage unchanged from rev189f. Verified headless: fresh FOXY-lock harness 24 assertions pass, 0 page errors. Honest limits: headless/solo playtest only; physical Infinix lag, real QR camera scan, two-phone hotspot, booth monitor and physical gamepad still unproven. At that time screenshots/video links still showed rev185/rev186; they have since been replaced by the rev190 set above.

> This file is a draft for the GitHub Release. Nothing here has been
> published. Create the Release on GitHub only when the author approves.
> Current live build: game **v9.4.7 rev190** (19 December 2026, index
> md5 `8f84e1e9de5c1bacf4d93713dcc03909`, version meta `9.4.7-rev190`,
> service-worker cache rev190) + coach card **rev140** unchanged.
> These notes draft rev190 (see banner); publish only
> after Ilham's approval (live game/sw.js checked 19 December 2026). The rev186 and
> v9.3.0 notes further down are kept as history.

## Title

HYPE CALL v9.4.7 rev190 — 2-player offline rhythm duel built to hype event booths

## Body

HYPE CALL is a zero-setup, 2-player local rhythm duel built to turn any Cloud9 x JetBrains event booth into a roaring esports stage. Two attendees face off head-to-head on one screen: first they CALL rock-paper-scissors mind games, then they BEAT the rhythm to prove it, while an 8-player King of the Hill queue keeps the booth line moving and the crowd cheering.

Two coaches face off in short rounds of tactical calls (RUSH / FAKE /
HOLD) and rhythm taps at a tempo set by difficulty (EASY 100, NORMAL
120, HARD 140 BPM, sudden death 160 BPM). A full match lasts
60–100 seconds, resets cleanly between players, and keeps a local
leaderboard for the booth. Play it here, no install:
https://ilhambuilds.github.io/hype-call/ (booth mode `?booth=1`,
second-monitor board `?board=1`).

### What changed in rev188–rev190 (18–19 December 2026)

Rev188 was polished through rev189b–rev189f with the AI bot inside
Bash.tv (doodle crowd, splash FOXY, glowing/smooth Classic notes),
rev189g shipped live after Muse inspection (FOXY sad → point →
motivating wave pose lock on CPU loss, portrait arena-poster/QR
layout, landscape tutorial placement; gameplay/BPM/scoring/storage
unchanged from rev189f), and rev190 adds on top:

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

Screenshots for this release: `docs/screenshots/rev190-booth-attract.png`,
`rev190-call.png`, `rev190-beat.png`, `rev190-board.png`,
`rev190-circle.png`, `rev190-operator-portrait.png`,
`rev190-end-cpu-loss.png` (captured from the rev190 final preview,
0 page errors). Videos: the public trailer and AI Workflow Story
linked at the end of this file still show rev185-era footage; the
rev189g/rev190 recut is not uploaded yet, so the links stay until the
new URLs exist.

### What changed in rev178–rev186 (16 December 2026)

The rev178–rev185 preview chain landed together in rev185 (index md5
`c6e684344b6ff970a9f8365fbcbe6b5a`), then rev186 added small polish only
(index md5 `8c7b31cbe6cfe4c603148fdded753617`, version meta
`9.4.3-rev186`, service-worker cache rev186, card.html rev140 unchanged,
gameplay unchanged).

- **Audit and KOTH hardening (rev178–rev179):** HOW TO PLAY skips with
  keyboard/gamepad after 1 s; solo CPU loss reads CPU WINS / TRY AGAIN
  with a winners-only leaderboard (0-win entries hidden); FOXY bubble
  hidden on wheel/reveal/end; desktop QR clear of REMATCH/CONTINUE.
  Fixed the fatal KOTH pending-challenger delete; Classic spam
  re-simulated (300 ms spam vs EASY 100% to 12%); Arrow HARD CPU no
  longer inverted; visitors cannot undo operator PERFORMANCE FULL via
  reduce motion or leaving kiosk fullscreen; attract queue overlap 0;
  corrupt localStorage sanitised; QUEUE FULL; portrait board whole.
- **Arrow Dance and Circle Drop are PC / booth-monitor only (rev180):**
  phones in portrait or landscape are forced to Classic Tap, including
  `?arrow=1` / `?circle=1` links, with phone Settings/operator rows
  labelled PC ONLY and locked. Attract/end overlap fixed in both
  orientations, KOTH rematch disabled while champion/queue is live,
  landscape long notes slimmer.
- **Voice, CSV, music, disco (rev181–rev184):** FOXY's KOTH voice is
  not cut off and the beat waits for her; CSV rounds always export
  winner-first (`rounds (winner first)` header, old data migrated),
  black landscape side columns gone, ARENA POSTER clear of FOXY;
  warmer match chiptune (5600 Hz filter, octave sparkle removed,
  eighth-note arp; BPM EASY 100 / NORMAL 120 / HARD 140 / sudden 160
  unchanged); disco only in PERFORMANCE FULL / full desktop booth,
  clean from the first frame in LOW/POTATO/reduce-motion/phone AUTO.
  Menu/trailer backsound remains "Chip Tune Beat" by lotsofsounds
  (CC0, not an original Ilham/Jolly track — see `CREDITS.md`); match
  chiptune is original WebAudio.
- **Playtest fixes and phone lag (rev185):** ARENA POSTER / ILH card
  text not doubled, PERFECT pop gone from behind attract panels,
  portrait NEXT DUEL not cut off. Phone lag traced to oversized canvas
  DPR: phone AUTO/LOW caps DPR at 1.0, shadowBlur off, background
  rebuild at most 30/s (4x CPU-throttled AUTO landscape attract 12.8 to
  19.7 fps, beat 16.6 to 26.0 fps; PERFORMANCE FULL and PC not
  reduced).
- **Polish only (rev186):** MORE + / MENU - glyphs instead of
  missing-font boxes, desktop title spacing clear of the JetBrains
  badge, inline SVG favicon; gameplay unchanged from rev185.
- **Verified:** rev185 headless **115 pass, 0 fail, 0 JS errors**, plus
  the per-revision rev178–rev184 checks in TESTING.md. Honest limits:
  headless is not a physical phone, gamepad is mock-tested only
  (physical stick untested), the QR card is a client-side souvenir
  rather than prize proof, playtesting is solo by Ilham, and there is
  no phone-controller mode. Screenshots:
  `docs/screenshots/rev185-booth-attract.png`, `rev185-call.png`,
  `rev185-beat.png`, `rev185-board.png`, `rev185-circle.png`.

### What changed in rev144–rev177

- **Three official beat styles:** Classic Tap, Arrow Dance (mirrored
  four-arrow lanes) and **Circle Drop** (mirrored red / yellow / green /
  blue lanes, long holds, gold glow distinct from yellow). (At the
  time phone pads sat four in a row under their lanes; since rev180
  Arrow/Circle are PC / booth-monitor only and phones play Classic
  Tap only.)
- **Timing you can learn:** GOOD · EARLY / GOOD · LATE feedback, clearer
  visual hierarchy, thick yellow hit line, bigger notes, slim long-note
  capsules, and an Arrow/Circle early catch up to 190 ms before the
  line as GOOD · EARLY (CPU excluded). CPU EASY is genuinely easy, and
  Classic Tap spam carries an escalating penalty (40 / 80 / 120, max
  160) so mashing cannot win.
- **A souvenir with no internet:** every named winner gets an on-screen
  arena-poster photo card (design B) to photograph, beside the QR coach
  card (card.html rev140, unchanged; its first scan still needs
  internet on the player's phone).
- **15 new chiptune tracks** (5 per difficulty, beatbox drums) forming
  the EASY/NORMAL/HARD decks — **25 patterns in total** in the SONG
  picker (AUTO + 25), sudden death still ORIGINAL. Phone audio/perf
  passes and audit fixes included.
- **Booth-operator safety:** claim anti-mistap plus a claim guard
  against Enter-spam, custom English confirmation popups, KOTH queue
  removal operator-only, operator panel closed completely mid-match,
  and an operator gamepad tester. Gamepad logic is mock-tested; a
  physical stick has never been tested.
- **Never looks frozen, never traps you:** landscape and portrait
  layouts tidied, crowd and spin wheel keep moving in reduced motion,
  weak phones auto-enable reduced motion, Settings PERFORMANCE
  AUTO / FULL lets a judge force full particles on a phone (AUTO
  default stays weak-phone safe), fullscreen is manual only,
  and tapping the attract screen no longer starts a match by accident.
  There is no phone-controller mode in rev186 (the rev165–rev168
  prototype was removed in rev169); the booth stays one screen,
  offline, keyboard / touch / gamepad.
- **Verified:** each rev144–rev177 step headless in Chromium with the
  counts recorded in TESTING.md (rev176 14/14 PASS, rev177 60/60 PASS, 0 JS
  errors), plus solo finger-playtests by the builder.

### History — what changed in v9.3.0

- **A surprise in every match:** each match draws one wild card (DOUBLE
  HYPE, SPEED UP (base difficulty +10 BPM), GOLD FEVER, SILENT NIGHT or HYPE STORM) that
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
- **Coach cards, rebuilt (rev30):** every card type now has its own FOXY —
  the winner holds the trophy with both hands, the EASY champion lifts a
  small trophy with one hand, the NORMAL champion holds a big trophy with
  eyes closed and smiling, the HARD champion lifts two trophies — no crowns
  on any champion, and every champion card uses the gold frame. The QR link is now
  private: your stats travel in the URL fragment, which browsers never send
  to any server. And each card has a photo frame — tap it to add your own
  photo from the camera or gallery; the photo stays only on your phone.
- **Fix (rev31):** the deciding round no longer cuts FOXY's round-win line off — the end screen now waits until the line finishes (max 6 s), so the round-3 win dubbing plays out before the leaderboard appears. Non-deciding rounds are unaffected.
- **Card back side (rev32):** every card now has a back that mirrors its front — same FOXY, same frame colour, same doodles and HYPE!/BOOM! words — with SCAN TO PLAY, a QR code to the game, and FOXY's challenge line. It prints as page 2, so the old blank second page is gone. Both footers now read CLOUD9 x JETBRAINS EVENT 2026, and the profile photo frame is bigger (140 px). The card stays a keepsake at about A5 size.
- **Streak uncapped (rev33):** the card no longer caps the streak at 99 — whatever the streak is, the player still gets a card and the number shows (STREAK x99, x150, and beyond).
- **Hype-burst overlap fixed (rev34):** during a hype burst the banner, speech bubble and combo popup no longer cover the CALL EDGE labels, and the burst label sits below FOXY instead of over his feet. The service worker now fetches card.html fresh from the network (it was cache-first on a cache pinned to rev28, so phones that had opened the card before kept seeing the old crowned FOXY even after the crown was removed).
- **Render flash fixed (rev35):** the card's FOXY image had a stale pre-rev30 picture baked in as its starting image, and the crown was only hidden by JavaScript after the page loaded — so during rendering the old crowned FOXY flashed on screen (the same pattern as PolyGlance). The starting image is now a transparent placeholder and the crown is hidden in the HTML itself, so nothing old ever shows.
- **Code crowd, polished (rev44):** the Cloud9 crowd is drawn in code — nine human esports players in blue-white numbered jerseys — and the other 24 themes use generic code crowds. Code beats images here: the crowd can change expression and pose, which a static image cannot.
- **The crowd cheers when you win the round (rev57):** the winning side raises its arms in a V, bounces and smiles for 2.6 seconds on the resolve screen; the losing side goes dim and slumps. The cheer is triggered by the real round-win path, and the crowd is capped at exactly 9 fans — no duplicate coach. The head no longer lifts off the neck in cheer frames (a 2 px gap that used to read as a broken neck on the muscular and skinny characters is fixed).
- **Crowd redrawn by Claude, verified and merged (rev59):** the Cloud9 crowd is redrawn as round pixel humans with jersey numbers back (1–9, all different) and real size variation (the kid is short, the big fan is widest, the coach is tall and thin). All 24 other themes are redrawn as object mascots — BEACH is a sandcastle, surfboard, umbrella, sunscreen bottle, starfish, watermelon, surfer and coconut, and every theme has its own 9-piece cast. Stage lights and a rim light (SHOWTIME) frame the crowd. The cheer from rev57 is merged in, so the new crowd cheers too. Verified: 0 JS errors, 25/25 themes load, 9 fans per theme.
- **Esports chiptunes + beatbox drums (rev60):** the 9 EASY/NORMAL songs are replaced by new esports chiptunes — all minor-key, driving and anthemic, one per vibe group — and every one of them now runs on a beatbox drum kit (punchier kick, crisper snare, sharper hats) built to cut through a noisy event floor. The old EASY/NORMAL songs are gone, and the ORIGINAL track can no longer come up at random on EASY/NORMAL. Sudden death and HARD are untouched and sample-identical. The service worker cache is bumped to rev60 so phones that played before get the new build.
- **Booth polish + warmer sound (rev61–rev75):** the game-over whistle becomes a classic chiptune whistle (C6→E6→G6) and weak phones get a performance pass (smoother sprites, cached backgrounds, pre-warmed sprites — full quality restored on PC/laptop); the chiptune melody is warmed with a 1200 Hz lowpass on all songs; the end screen no longer auto-advances so players have unlimited time to screenshot their QR; the combo-fire effect and the initials countdown are removed; the crowd flags are removed; the theme can no longer be changed mid-match (T key locked); the KOTH button and captions are moved clear of each other and the KOTH queue is locked so an empty queue can no longer start a match; the queue panel is moved below the Cloud9 logo; a miss always costs −60 hype; and the HARD rhythm gets syncopated patterns (off-beat notes) so it is no longer predictable.
- **15 new rolling chiptunes, echo twist, 9 wild cards (rev76–rev79):** every difficulty now rolls its own 5 songs — EASY gets 5 bright major-key chiptunes (Sunny, Breeze, Meadow, Picnic, Playtime, 100 BPM), NORMAL gets 5 energetic ones (Highway, Citylight, Stadium, Neon, Voltage, 120 BPM), HARD gets 5 driving minor-key ones (Rampage, Dreadnought, Champion, Swagger, Stalker, 140 BPM) — each deck shuffles and reshuffles when exhausted, so no song repeats twice in a row; sudden death still plays the ORIGINAL track and the 9 esports songs stay available from the SONG picker. The SILENT twist is removed and replaced by **ECHO** (every PERFECT hit earns +50% bonus hype, with an ECHO +50 pop). The mystery wheel now holds 9 wild cards — Double, Speed, Gold, Storm, plus **Blind Beat** (ghost notes, faintly visible until 150 ms before the hit), **Combo Rush** (combo +2 per hit), **Double Notes** (denser pattern), **Slow Mo** (BPM −20) and **Perfect Only** (only PERFECT earns hype) — all active only in the mystery round. Verified: 0 JS errors, all 15 new songs play in their difficulty, sudden death still ORIGINAL, all 9 wild cards appear. The service worker cache is bumped to rev79. Live commit `af28c850`, index.html 4.022.453 byte, md5 `ddc956cb2f7762dad4c3634adfc19fd7`.
- **Smarter CPU, tighter HARD timing, doodles always visible, button click sounds (rev80–rev81):** the CPU now learns the player's CALL pattern and counters it — spam one call and the CPU exploits it (HARD counter rate 0.48–0.60 → 0.89–0.91 after 30 rounds of spam), mix your calls and it cannot predict you (counter rate stays ~0.10 on a balanced history), so the game now tests brain as well as reflex. HARD timing is tightened ~17% (PERFECT 60→50 ms, GOOD 120→100 ms with CALL advantage; 45→40 ms / 90→75 ms without) while EASY/NORMAL are unchanged and PERFECT is still achievable. Background doodles no longer shrink to invisible (minimum pulse size 0.3x → 0.6x), fall with higher alpha (0.5/0.6 → 0.7/0.8), and crowd-head doodles appear 80–100% of the time for 2.5 s instead of 40–75% for 1.5 s. Every button now clicks: the existing UI click (`sfx(1)`, 660 Hz square, 0.08 s) is wired through a new `uiClick()` helper with 80 ms dedupe to TAP TO PLAY, HOW TO PLAY, SETTINGS, pause, REMATCH, SOLO VS CPU, all 12 pause-menu buttons, the operator panel and more (26 patches, 30 call sites) — the BEAT pads keep their hit/miss sounds. Verified: 0 JS errors, 42/42 button checks pass with exactly one click per press. The service worker cache is bumped to rev81. Live commit `e52f1120`, index.html 4.023.333 byte, md5 `5ed54238ff744ecf04c02389755290c9`.
- **Doodles stay visible on weak phones (rev82):** LOW mode used to kill the doodles entirely — the crowd-head doodles were skipped with an early `if(LOW)return;` and the background was a single frozen snapshot, so on a weak phone (the owner's Infinix Hot 20i) the doodles vanished completely. Now LOW keeps lightweight versions: crowd-head doodles still appear (80% chance, ~6 s cycle, no motion lines or rotation wobble) and the background snapshot refreshes every 500 ms (2 fps, same canvas reused) instead of freezing once, and CLOUD9 in LOW now snapshots clouds + logo instead of the logo alone. Verified with pixel evidence: the cloud region in attract LOW has 346 white pixels (left) + 44 (middle) in rev82 vs 0/0 in rev81, and the LOW frame cost is unchanged (median 36 ms vs 35.5 ms, longtasks 51 vs 54). Brain/reflex and button sounds are untouched. The service worker cache is bumped to rev82. Live commit `19f5f869`, index.html 4.024.043 byte, md5 `ac918295ae6a9050d81bd6e8a954a79f`.
- **Post-match DEBRIEF (rev86):** the end screen now shows a per-player debrief panel (replacing the narrow MATCH STATS block): accuracy, CALL win rate, a big S/A/B/C rank, per-CALL wins (RUSH/HOLD/FAKE), PERFECT/GOOD/MISS counts, best combo, total hype and peak hype — all from real match counters, no invented numbers. Rank: S = accuracy ≥90% + CALL ≥60%, A = ≥80% + ≥50%, B = ≥65% + ≥40%, else C. It works in King of the Hill too (title becomes DEBRIEF · CHAMPION xN, button stays CONTINUE?). Verified: 0 JS errors in 6 headless runs, real matches played through the game's own input path (win, loss, sudden death 3–2, 360×640 LOW), all debrief numbers matched the dumped counters; the KOTH branch was playtested by the owner on his own phone (2 matches, NOV champion, streak x1 → x2, debrief clean). The service worker cache is bumped to rev86. Live commit `436cd4f7`, index.html 4.025.571 byte, md5 `3daeb1a2154b6d79804669dc67dfc80c`.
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
- **FOXY always finishes her line before the leaderboard** (rev19): the
  end screen no longer auto-switches to attract after 9 seconds while
  FOXY is still speaking — the loss branch used to bypass the
  speaking guard, so her line could be cut mid-sentence; now the
  transition waits for the line to finish, for loss lines, win lines and
  champion lines alike. Measured: line 28 plays to completion
  (3025/3060 ms) before the end screen leaves, and a forced 3840 ms
  line at ~8 s holds the screen until ~12.1 s.
- **Each difficulty has its own beat speed** (rev19): EASY 100 BPM,
  NORMAL 120 BPM, HARD 140 BPM (sudden death stays 160 BPM) — the tempo
  drives the note timing, and since rev22 each difficulty also has its own
  recorded music track at exactly that BPM, so the beat grid still lines
  up with the music. The fast twist and the SPEED UP wild card are now base difficulty +10
  BPM (110 / 130 / 150), never slower than the HARD base. Measured three
  ways (beat duration, recorded beat time, live kick intervals).
- **The loss dare now rotates, starting with line 28** (rev19): the
  rematch dubbing is a deterministic cycle [28, 26, 27] — the first loss
  after this fix always plays line 28 ('Maybe you can try again for the
  best'), then it rotates 26, 27, 28, 26, 27, 28, so all three come up
  regularly and 28 keeps coming back. This replaces the rev18 random
  weighting. Measured over 9 losses: exactly 28,26,27,28,26,27,28,26,27.
- **Updates now reach phones that already played the game** (rev20): the
  service worker used to serve index.html from its cache forever (cache
  name pinned to the game version 9.3.0, which never changed), so rev19
  never showed up on a phone that had played before — closing the tab did
  not help, because the worker lives at origin level. Now the worker
  fetches index.html from the network whenever the phone is online (and
  refreshes its cache), falling back to the cached copy only when offline
  — so a new deploy lands on the next visit, and booth offline play still
  works. Verified 24/24 in headless Chromium: stale build served, then
  the new worker installed, purged the old cache, and the fresh build
  served after one reload; with the server down, the game still loaded
  from cache. The coach card (card.html) is still never cached.
- **Menu music before you play** (rev21): the attract/menu screen now has
  its own track — "Chip Tune Beat" by lotsofsounds, a CC0 chiptune beat (1:55, 117 BPM, not an original Ilham/Jolly track),
  free with no attribution — so the menu feels as hyped as the match.
  It only starts after your first tap (browsers forbid sounding audio
  before a gesture), loops while you browse the menu, stops the moment a
  match starts, and comes back when you return to the menu afterwards.
  It plays underneath FOXY's menu dubbing without cutting her off, and
  it still plays offline (it lives inside the single file). The match
  music was untouched at that point — still the synth chiptune that
  follows the difficulty BPM (rev22 later replaced it with a track per
  difficulty, below). Verified 38/38 in headless Chromium, 0 page errors,
  and the rev19 suite re-run 42/42.
- **A real track for every match** (rev22): the synthesized match music
  is replaced by a recorded track per difficulty, at exactly the
  difficulty's BPM — EASY gets a chiptune Gameboy loop (100 BPM, 0:38),
  NORMAL a long chiptune loop (120 BPM, 1:04), HARD Level Select (140 BPM,
  1:05), sudden death Boss Room (160 BPM, 0:58). All four are free (CC0 /
  SheetSound, no attribution needed) and live inside the single file, so
  they play offline. Each track loops through the whole match, switches
  to Boss Room the moment sudden death starts, pauses on silent rounds
  and resumes on the next round, and stops when the match ends (the menu
  track comes back on attract). The beat grid still follows difficulty
  BPM + twist, so the notes stay on time; the SPEED UP twist does not
  change the track tempo (fixed-tempo tracks). Verified 35/35 in headless
  Chromium, 0 page errors, and the rev19 suite re-run 41/42 (the one miss
  is the old synth-kick check, obsolete now the music is a recorded track).
- **Five tracks that take turns, and a beat you can actually follow** (rev23): the four
  per-difficulty tracks are replaced by five real tracks that rotate one
  per match — Retro Dreamscape (~150 BPM, 2:00), Nostalgic Pixel Journey
  (~108 BPM, 1:44), Retro Heartbeat (~170 BPM, 2:00), Pixelated Groove
  (~143 BPM, 2:00), Nostalgic Beats (~123 BPM, 2:00). All five are free
  and live inside the single file, so they play offline, and the rotation
  is remembered across reloads, so the next match always plays the next
  track. The beat grid still follows difficulty BPM + twist, so the notes
  stay on time. The beat itself is now a loud tick+kick that plays on
  every beat (20 ticks per NORMAL round), while the match track is turned
  down to 0.35x — so the rhythm leads the music instead of being drowned
  by it. The menu track now also plays during the demo, which used to be
  silent. Verified 37/37 in headless Chromium, 0 page errors, and the
  rev19 suite re-run 41/42 (the one miss is the old synth-kick check,
  obsolete now the music is a recorded track).
- **Twenty chiptunes that feel familiar, and a different one every round** (rev24): the five
  recorded tracks and the tick+kick beat are gone — the match music is now 20 synthesized
  chiptune patterns on the music1 model, and the melodies are transcribed from the tracks
  players already know: the four rev22 chiptunes (Chiptune Gameboy Loop, Long Chiptune Game
  Loop, Level Select, Boss Room) and ilham's five uploads (Retro Dreamscape, Nostalgic Pixel
  Journey, Retro Heartbeat, Pixelated Groove, Nostalgic Beats). A shuffled deck picks a
  different pattern each round with no repeat in a match, so a match never sounds the same
  twice, and the pause-menu SONG picker lets you choose one pattern (or AUTO). The menu
  track (Chip Tune Beat) stays, and still plays during the demo. All code, no audio files —
  the single file shrinks from about 11.4 MB to about 4.5 MB and still plays fully offline.
  Verified 33/33 in headless Chromium, 0 page errors, and the rev19 suite re-run 42/42 (the
  old synth-kick check passes again now the chiptune kick is back).
- **The 2-player winner finally hears the win line** (rev25): a 2-player
  match used to end with FOXY saying "Maybe you can try again for the
  best" even when you had just won 3-0 — the end-screen line only knew
  about wins against the CPU. Now a 2-player win plays "You're the
  winner!" on the end screen, and the "try again" line moves to where it
  belongs: when the loser hits REMATCH, FOXY says it at the start of
  round 1 as a challenge for the new match. A 2-player loss plays one of
  the other rematch lines (26/27) on the end screen instead. Against the
  CPU nothing changes — a loss still plays the rematch cycle [28,26,27]
  on the end screen, and a win still plays the win rotation. Verified
  41/41 in headless Chromium, 0 page errors, and the rev19 suite re-run
  42/42.
- **The 2-player winner finally sees the win headline** (rev26): FOXY
  already said "You're the winner!" after rev25, but the big headline at
  the top of the end screen still read "GAME OVER" when you beat a
  friend. Now a 2-player win shows **"You're the winner!"** as the
  headline, matching the voice line; a 2-player loss still shows
  "GAME OVER". Against the CPU nothing changes.
- **Bouncy match music** (rev26): the match soundtrack is now 5 new
  bouncy chiptunes — Practice Room, Warmup Rush,
  Lobby Loop, Clutch Time, After Party — on EASY and NORMAL, a
  different one each round from a shuffled deck with no repeat until all
  5 are played. HARD and sudden death keep the original music1, the
  chiptune ilham chose as the model. The old 19 patterns are gone, the
  SONG picker now offers AUTO + the 5 new names + Original, and the menu
  track (Chip Tune Beat) stays. Verified 57/57 in headless Chromium,
  0 page errors, and the rev19 suite re-run 42/42.
- **4 new chiptunes + theme-matched music + trumpet lead** (rev27): the
  match soundtrack grows to 10 synthesized chiptune patterns — Drive,
  Groove, Hero and Night join the 5 bouncy patterns and the original
  music1. The music now follows the current theme: each of the 25 themes
  maps to a vibe group (bright, bouncy, energetic, groovy, heroic, dark)
  and EASY/NORMAL roll the chiptunes of that theme's group, so the
  soundtrack fits what you see. HARD and sudden death still play the
  original music1. The SONG picker now offers AUTO + 5 new names +
  Drive/Groove/Hero/Night + Original. The lead melody (trumpet) is
  clearer in the mix — same music1 lead sound, gain lifted modestly so
  it sits above the bass and drums without dominating. The rival-game
  name used for the bouncy patterns is gone from the game and the docs.
  Verified 66/66 in headless Chromium, 0 page errors, and the rev19
  suite re-run 42/42.
- **First-time hint, renamed songs, smaller menu track, cached coach card**
  (rev28): a new player sees one skippable hint screen before their first
  match (auto-advances after 10 s, never shown again), and the attract
  screen cycles short how-to captions so the game explains itself. The 5
  bouncy songs got esports names — Practice Room, Warmup Rush, Lobby
  Loop, Clutch Time, After Party — labels only, order and theme mapping
  unchanged. The menu track was re-encoded mono 64 kbps → mono 32 kbps
  (917,673 → 458,937 bytes) with no clearly audible loss; the whole file
  shrank 4,504,884 → 3,894,124 bytes (-13.5%). The service worker now
  caches `card.html` (a previously opened card loads offline) and the end
  screen says so honestly under the QR: "NEEDS INTERNET ON YOUR PHONE"
  — the first scan still needs internet on the player's own phone. Three
  dead functions were deleted (`bpop`, `streakGet`, `dBubble`). Balance
  was rebalanced in rev29 (ilham approved 7 Dec): the CALL bonus went
  +200 → +400 hype; a fresh 1,200 CPU-vs-CPU matches show rhythm
  deciding 75.9% of matches vs 73.3% for the CALL (was 80.2% vs 64.7%),
  disagreements 51.8% / 48.2% — verdict BALANCED. Verified 66/66 (gate) + 42/42
  (rev19 regression) + 7/7 (hint) + 38/38 (menu music) + 13/13 (service
  worker) in headless Chromium, 0 page errors, live files md5-verified.
- **Honest note:** Junie's quota ran out during this release, so the
  last fourteen revisions were built directly, without Junie — rev14 (9
  review fixes), rev15 (the surprises above), rev16 (FOXY line 28), rev17
  (fireworks only on a human win), rev18 (FOXY line 28 weighted + no
  consecutive silent rounds), rev19 (end screen waits for FOXY's
  line, per-difficulty BPM, rematch rolling cycle), rev20 (service
  worker update delivery), rev21 (Chip Tune Beat menu music), rev22
  (per-difficulty match music tracks), rev23 (five rotating match
  tracks, tick+kick beat anchor, mix fix, demo sound), rev24 (20
  transcribed chiptune patterns — melodies from the rev22 + rev23
  tracks — per-round deck, SONG picker), rev25 (2-player end-screen
  FOXY line fix — line 12 exactly on a 2-player win, line 28 moves to
  round 1 of a 2-player rematch, CPU rematch cycle unchanged) and rev26
  (2-player end-screen headline fix — 'You're the winner!' on a
  2-player win — plus bouncy match music — 5 new bouncy patterns for
  EASY/NORMAL, original music1 kept for HARD + sudden death, SONG picker
  AUTO + 5 new names + Original) and rev27 (4 new chiptune patterns —
  Drive, Groove, Hero, Night — theme-matched match music for all 25
  themes, clearer trumpet lead, SONG picker AUTO + 5 new names +
  Drive/Groove/Hero/Night + Original, rival-game name removed).
  The Junie evidence for v7.4–rev13 is preserved in `.junie/`. Early
  prototypes (v1–v7.3) were built with Claude's assistance; from v7.4
  through rev13, implementation went through Junie — after that Junie's
  quota ran out, so rev14–rev44 were built directly (see the honest note
  above). The rev59 crowd was drawn by Claude and verified line by line
  against the real code before merging; the rev57 cheer and the rev60
  music work were built directly on top of it.
- **Verified:** logic suite 41/41, end-to-end 52/52 plus an independent
  69/69 probe, 0 page errors; rev16 re-verified (syntax 5/5, logic 41/41,
  end-to-end 18 checks + 6 loss-flow checks); rev17 re-verified (25/25
  checks: loss end 0 particles, win end 150 particles); rev18 re-verified
  (23/23 checks: line 28 12/25 losses, 0 consecutive silent rounds);
  rev19 re-verified (42/42 checks: FOXY lines play to completion before
  the leaderboard, EASY 100 / NORMAL 120 / HARD 140 BPM, rematch cycle
  28,26,27); rev20 re-verified (24/24 checks: stale build served, new
  worker installed and purged the old cache, fresh build served after one
  reload, game still loads with the server down); rev21 re-verified (38/38
  checks: menu track plays after first tap, loops, stops on match start,
  resumes on attract, runs under FOXY's menu dubbing, plays offline);
  rev22 re-verified (35/35 checks: one track per difficulty at the
  difficulty BPM, loops, switches to Boss Room at sudden death, pauses on
  silent rounds, stops at match end, menu track resumes on attract, no
  audio fetches, plays offline); rev23 re-verified (37/37 checks: five
  tracks rotate one per match in order, track stays fixed within a match,
  beat tick+kick plays on every beat at full gain while the match track
  is turned down, menu track plays during the demo, no audio fetches,
  plays offline); rev24 re-verified (33/33 checks: 20 transcribed chiptune
  patterns on the music1 model, a different pattern each round with no
  repeat in a match, SONG picker cycles and persists, menu track plays on
  attract and during the demo, no audio fetches, plays offline);
  rev25 re-verified (41/41 checks: 2-player win plays line 12 exactly
  on the end screen, REMATCH plays line 28 at round 1, 2-player loss
  plays rematch line 26/27 on the end screen, vs CPU keeps the win
  rotation and the end-screen rematch cycle, no line 28 leaks into a
  fresh match);
  rev26 re-verified (57/57 checks: 2-player win headline "You're the
  winner!" on the end screen, 2-player loss headline GAME OVER, EASY/
  NORMAL roll all 5 bouncy patterns with no repeat, HARD + sudden death
  play the original music1, SONG picks override difficulty, menu track
  plays on attract);
  rev27 re-verified (66/66 checks: 4 new chiptune patterns with exact
  arrays and functions, MFN 10 patterns and SGL 11 entries, THEME_SONG
  maps all 25 themes to a vibe group, EASY/NORMAL roll only the current
  theme's group, HARD + sudden death play music1, SONG picks override
  difficulty, trumpet lead clearly audible but balanced in the offline
  render, no rival-game name in the game or the docs).
  rev57 re-verified (cheer triggers on the real round-win path, 2.6 s,
  9 fans, coach once, 0 neck gaps across all cheer frames, 0 page errors);
  rev59 re-verified (Claude crowd merged with the rev57 cheer: 0 JS errors,
  25/25 themes load, jersey numbers 1–9 all different, 9 fans per theme);
  rev60 re-verified (9 new esports songs play with beatbox drums, sudden
  death + HARD sample-identical to rev59, ORIGINAL never picked on
  EASY/NORMAL over 1,000 simulated picks, cheer still works, 0 page errors).
  One file, about 4.0 MB (rev60).

### Links

- Play: https://ilhambuilds.github.io/hype-call/
- Booth mode: https://ilhambuilds.github.io/hype-call/?booth=1
- Trailer: https://youtu.be/l-hS79gTZqk (rev185-era footage; recut not uploaded yet)
- AI Workflow Story: https://youtu.be/EWWdNfMzo7U (rev185-era footage; recut not uploaded yet)
- Logic tests: `TESTING.md`
- Design decisions: `docs/DESIGN_DECISIONS.md`
