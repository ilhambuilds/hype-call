# Changelog

## rev201 follow-up — booth menu, readability and Wi-Fi

- QUICK DUEL label no longer runs past the edge of its button on phones.
- SOLO VS CPU is on the booth start menu, and hidden while a KOTH queue is live.
- Wider note lanes, shorter scout reports and a dimmed background during BEAT.
- Stalled booth Wi-Fi: the saved copy opens after about 2.5 seconds.
- Sharper rendering on PC and phones, with softer top lights. On AUTO, a phone
  that stays slow steps down to a lighter resolution, never in the middle of BEAT.
- FOXY dances on the spot, a tap is a light hop, and FOXY no longer covers
  NEEDS INTERNET. On the leaderboard, end screen and CPU modes FOXY points and waves.
- Shorter start-menu buttons in landscape.
- Calmer stage: sweeping disco lights, background fireworks, balloons and mirror balls
  are gone, and only a third of the other rising and falling objects remain.
- The default booth event name is now **Cloud9xJetbrains**, also on the printed card.
- CALL CLASH: the two calls collide on screen before the result panel. RUSH breaks
  FAKE, HOLD bounces RUSH, FAKE slips past HOLD, then READ! appears in the winner's colour.
- The crowd takes sides: fans switch to the colour of the player who leads.
- LAST ROUND: before a tied final round the arena goes quiet for two heartbeats.
- MATCH!: the winning round ends with the loser's hype bar breaking and the crowd jumping.
- LEAD CHANGE! appears inside the hype bar during BEAT, so it never covers a note.
- New synthesized sounds for each CALL result, LAST ROUND, MATCH! and lead changes.
- Every theme keeps one kind of moving object. The Cloud9 themes keep a few more.
- BRICK theme redrawn as a toy-brick kingdom.
- CLOUD9 ARENA redrawn as an esports stadium: two tiers of fans, LED ribbons, team booths, camera
  drones and a live score screen between the lanes in landscape and on PC.
- MATCH POINT replaces the round number when one player is one round from winning.
- Every stage object redrawn as a larger, more detailed pixel sprite with shading and texture.
- Every theme now has its own landmark: a sunken temple, a tree house, a dragon skull, an ice
  castle, a sphinx, a haunted mansion, a ringed planet, a robot dock, a sky city and more.
- In landscape and on PC the landmark stands between the two lanes, where small cabinets used to be.
- Weaker props replaced by new ones: submarine, biplane, comet, airship, meteor, helicopter,
  flying carpet, ghost ship, diving bell, winged letter, UFO, brazier, totem, moon rover, fountain,
  DJ decks and film camera. No animals among the moving objects. The small cloud tags are gone.
- Arrow Dance and Circle Drop timing is easier to read: a note that touches its target counts as
  GOOD, on the yellow line is PERFECT. The target lights up as soon as a note can be hit. Notes in these two modes travel faster on screen; the song and note pattern are unchanged.
  A tap just before a note arrives shows TOO EARLY and costs nothing.
- FOXY has five new four-frame moves (dance, watch, laugh, spin, trophy). One scene, one act: megaphone and one move in
  the menu, one spin on HYPE BURST, dance or laugh on a round win, and the trophy stays up on the end screen.
  Reduced motion keeps them slower and without the spin.
- The crowd is calmer: each side sways together and holds one gesture at a time, instead of every fan moving on their
  own. Jumps are saved for HYPE BURST, MATCH and the first moments of a win.
- A hit note now stops for a blink, then bursts into square pixels that drop and shrink away. PERFECT adds a ring
  and light up the lane, GOOD is smaller. Slow phones get a lighter version, reduced motion gets none. Visual only: timing and
  scoring are unchanged.
- FOXY's speech bubble is smaller and sits next to FOXY. If FOXY is not on screen, only the voice plays.
- The menu track keeps playing through the CPU vs CPU demo. Match sounds stay muted there.
- Fullscreen is on by default from the first tap or key press, because browsers do not allow it earlier. Esc or
  SETTINGS turns it off.
- Fixed: on a phone low on memory the browser could drop the canvas, and the whole arena shrank into the top-left
  corner. The game now notices this on the next frame, restores its scale, rebuilds lost sprites and switches a touch
  device to a lighter picture. Tested by wiping every canvas on purpose in the menu and during BEAT.
- The QR Coach Card is now a collectible card in real card proportions (63:88): photo and name on top, an arena
  picture with 15 posed fans and FOXY, a star rank, two skill rows (accuracy and combo), wins, streak and a card
  number from 001/006 to 006/006. The top three tiers have a holo shine. DOWNLOAD PNG and PRINT match the screen.
  The back is a plain patterned field with HYPE CALL and Cloud9 x JetBrains 2026 (its QR code was removed).
- The crowd now has 11 real arm poses: clap, fist pump, point, heart, hands on head, facepalm, crossed arms,
  think, flex, shout and wave. They follow the match: fans think during CALL, the winning side shows its call
  after the clash, fans clap in BEAT and the losing side covers its face. Tap a fan on the menu or end screen
  for a pose. Visual only.
- First-match arrows teach new players what to press: START HERE on the menu, PICK ONE in the first CALL and
  WAIT, READY, TAP! in the first BEAT. They leave after three hits and never show in later rounds. Outside
  booth mode they stop after the first finished match.
- CARD DEX redrawn: six mystery cards in their real colours with a question mark, all visible at once on a
  booth screen. Winning and scanning the QR reveals the card.
- Coach Card: the Cloud9 x JetBrains row no longer runs past the card edge on phones.
- Booth: the end screen stays about 35 seconds while a coach card QR is shown (25 with a KOTH queue), so
  there is time to scan. CONTINUE and NEXT DUEL still skip it.
- Booth: if both players walk away after a round, the game returns to the start screen one round sooner.
- Long sessions use less memory: crowd costumes that left the stage are cleared between rounds.
- Circle Drop notes now carry each theme's pattern and icon. Lane colours and key letters are unchanged.
- Arrow Dance notes carry the same theme patterns.
- Arrow Dance and Circle Drop now work on phones vs CPU: the player lane takes most of the screen,
  with four large touch pads across the full width.
- Two players can use Arrow Dance and Circle Drop on smaller booth screens and tablets
  (from 800x480, at least 560 px wide). Phones still use Classic Tap for two players.
- Fixed the crowd on the initials screen snapping back after each walk. Steps are now one
  continuous movement and the fans no longer shimmer while they change size.
- PERFORMANCE FULL on touch devices now follows the measured speed. If the phone falls behind it
  drops the glow sticks first, then sharpness and effects, one step at a time. PC is unchanged.
- MIND READER: the end screen shows who won the most CALL duels, for example "ILH WON 4 OF 5 CALLS". Two players on one phone play Classic Tap.
- A visible BEAT IN 3, 2, 1 countdown after every CALL result, and the seconds left shown as a
  number during CALL and BEAT.
- On the initials screen fans now walk between rows: right foot first going forward, left foot
  first going back.
- Rules, scoring and note timing are unchanged. The reveal is about 2.6 s
  longer, a tied final round opens 2.6 s later, and the last result stays 1 s longer.

## rev201 follow-up — trailer

- Trailer updated to the rev201 cut: https://youtu.be/NYo9Ks-aLLQ
  (scripted demo, not real players).

## rev201 follow-up — workflow video

- AI workflow video updated to the rev201 cut: https://youtu.be/9TYFr5G0Dgc
  The trailer link is unchanged.

## rev201 follow-up — timing guide and docs

- The timing guide on the CALL winner's lane was drawn at 120 ms (100 ms on
  HARD), but taps count up to 100 ms (85 ms on HARD). The guide now matches.
  Scoring and balance are unchanged.
- DESIGN.md brought up to rev201. Claude's builds, dates and old "current
  live build" wording corrected in README and WORKFLOW.
- CREDITS.md: the win/lose sounds are confirmed as our own synthesized
  sounds, with the original working notes added in `docs/audio/`.

## rev201 final — 26 December 2026 (v9.4.18-rev201), live

- CSV and leaderboard: booth export uses one consistent event name
  (including old rows), active match duration instead of wall-clock,
  `+07:00` timestamps. Human winners including PL1 and wins against the
  CPU enter the leaderboard; CPU/demo do not.
- Booth EVENT NAME defaults to **Cloud9xJetbrains Event** when blank or
  spaces, across operator panel, CSV header/rows/filename, second-monitor
  board and QR payload. A custom event name is respected and storage is
  not overwritten. Standard mode stays HYPE CALL.
- FOXY's "hear that roar" line removed from the game entirely: taken out
  of the round-win pool, text emptied and guarded in `foxSay`, so it
  cannot trigger from any path. Other FOXY lines remain.
- Idle countdown confirmed booth-only by design; standard Game Over has
  no timer so QR and leaderboard stay readable.
- Arena poster on Game Over is clean: trophy, name, stats and QR, with no
  crowd inside the poster.
- 6-tier coach card redesigned (rookie/tactical/clutch/champion/streak/
  legend): full-surface bronze, silver, copper, gold, bright gold and
  holo rainbow materials, still posed mascot crowd from the rev201 game
  crowd code, FOXY with a small trophy beside the HYPE CALL title, big
  photo frame for a participant photo before printing, big player stats,
  Cloud9 x JetBrains logos, BOOTH EDITION beside the JetBrains logo and
  "Cloud9xJetbrains Event 2026". Pixel font only, no particles. Print
  layout checked at A4 and ISO A6 so stats/footer are not cut off.
- Operator Preview Cards (6 tiers) opens the live `card.html` tiers.
- Service-worker cache bumped to rev201; index and card are network-first
  with offline fallback after first load.
- Docs synced to rev201: README (rev201 package basis, updated with
  final facts), this changelog, testing and workflow records. Trailer and
  workflow videos still honestly show rev198.
- CI workflow added in the same revision so it runs against the rev201
  build; GitHub Actions is green ([run 51923733944](https://github.com/ilhambuilds/hype-call/actions/runs/51923733944), commit
  `f37f9fe`, 26 December 2026).
- CI suite brought up to rev201: the particles check now asserts the
  rev201 version meta, and the playtest-log simulation sets the active
  match duration the rev201 CSV uses instead of wall-clock time. The
  full one-command suite passes 6/6 locally on the rev201 build.

## rev201 — 25 December 2026 (v9.4.18-rev201), deployed 26 December 2026

- CALL flow: both players lock, then the 3-2-1 countdown, then REVEAL, then
  BEAT. Picks, the +200 hype and the timing edge stay hidden until REVEAL. The
  CPU's pick is hidden too.
- Classic notes follow the theme: own colours, body and icon for each theme
  (the two Cloud9 themes share one). Arrow notes follow the colours. Circle
  Drop keeps its lane colours. Colorblind mode is unchanged.
- Crowd costumes: five full outfits per theme, 130 in total. Sleeves keep the
  team colour.
- Boats only sail on water. On BEACH they used to cross the sand; the sea there
  is now wider. The OCEAN shipwreck was redrawn, and SUNSET no longer has
  umbrellas and surfboards floating on the sea.
- Mascot costumes: four per theme, worn by about half the crowd. Aliens and
  astronauts in GALAXY; donut, cake and cupcake in CANDY; and more.
- Hit notes shatter on the yellow line. PERFECT breaks wider than GOOD. Off with
  REDUCE MOTION.
- Only one FOXY at a time after a round or match. The HYPE BURST FOXY stops at
  the round result, and the poster card shows a trophy instead of a second FOXY.
- End screen on phone, tablet and landscape: flags and the footer logo no longer
  cover the title, card or QR code.
- FOXY no longer blinks. Any pause over 200 ms used to replay her pop-in from
  size zero, so she vanished for a moment. Poses are also cut once in memory.
- HUD: dark plates behind CALL, REVEAL, READY and the round result; combo sits
  at the top of the lane; MISS, crowd percentages and side panels no longer
  collide; the arena name pill is gone during play.
- New classic notes: neon rim, dark core, bright bar and arrow; gold has stars.
- Backgrounds: 22 themes got matching ground. NEON NIGHT, DISCO, MONO, TOXIC,
  STEEL, CORAL, ARCADE and GALAXY got new scenery. Cars were replaced by
  vending machines (NEON NIGHT) and toy robots (BRICK).
- Booth: operator panel gained OPENING CHECK with a sound test, and VOLUME.
  In booth mode the page reloads itself if drawing stops for 10 seconds.
- Simple rules by default: round 1 is CALL + BEAT only, one TWIST per round
  from round 2. Wild card, jackpot, mystery round and FOXY challenge moved to
  PARTY RULES (operator panel or `?rules=party`), off by default.
- CALL rebalanced: +200 hype (was +400) and a smaller timing edge. No extra
  gold notes for the winner, no filler notes for the loser.
- Two-player CALL picks stay hidden until REVEAL.
- Abandoned matches warn after one idle round and return to attract after two.
- Shift, Ctrl and Alt no longer block the other player's keys.
- Duplicate initials are rejected; solo asks for initials first.
- CPU vs CPU demo is silent. AUTO performance stays light on touch devices.
- FOXY hops across the splash screen. Flagpoles stop at the floor line.
- Overlaps fixed on phone, tablet and the 1080p booth attract screen.
- Crowd no longer flashes grey on every MISS (old behaviour, seen since at
  least rev200). The page background is navy from the first frame.
- Crowd dances: step-touch, jump, hands-up wave and running man, 8 beats each.
  Hips, legs and upper body move separately, with a small delay per fan.
- Arcade look: neon dance floor that scrolls with the beat, arcade cabinets on
  the horizon and chasing bulbs on the stage edge.
- The round Cloud9 logo in the centre is gone. One waving flag per side; the
  still copy behind it is gone.
- Tablet: FOXY's bubble no longer covers the CALL triangles.
- Clean play: from the twist wheel to the end of BEAT, floating background
  objects fade out and the floor dims. Clouds and horizon scenery stay. The
  full show returns on a round win, on the end screen and in attract.
- Arcade cabinets no longer overlap text, panels or edge props. They show in
  attract and BEAT, in the free strip between the lanes, and hide during CALL,
  REVEAL, round results, HYPE BURST and the leaderboard. Always solid.
- Music: 25 new original chiptunes written in code (8 EASY, 8 NORMAL, 8 HARD,
  1 sudden death), played live by a small synth. The 16 recorded MP3 match
  songs are gone, so the HTML file went from about 10 MB to 4.8 MB.
- Hit sounds: PERFECT, GOOD and miss sound different. Hit notes follow the
  song's chord and climb with the combo; P1 is left, P2 is right. Every 10
  combo gets a crowd HEY, HYPE BURST gets an air horn.
- Smooth FULL on phones and tablets: background repaints 30 times per second,
  canvas blur is off, and canvas sharpness steps down only while the device is
  slow (never during BEAT). All other FULL effects stay on. Measured in a
  desktop browser at phone size, not on a real Android phone yet.
- Auto-MISS now uses the same timing window as a tap.
- `card.html` has an inline icon, so it no longer logs a favicon 404.

## rev199 — live 23 December 2026 (v9.4.16-rev199)

- Booth panel/bubble/label overlap fixes from Ilham's phone checks:
  booth challenge panel shrunk in landscape and portrait so it no
  longer covers QUICK DUEL, FOXY bubble below FOXY in portrait,
  duplicate yellow CALL labels removed, SONG/TWIST ready text and
  HYPE BURST label on dark backgrounds below the white text,
  countdown moved and shrunk, arena pill hidden in portrait.
  Gameplay, BPM and scoring unchanged.
- Version meta `9.4.16-rev199`, index md5
  `e40e98420d6b5635bd6d3106a8579ac9`, service-worker cache rev199,
  coach card rev140 unchanged.
- Verified headless 1280x720 and 360x720 booth attract, zero
  page/console errors, match starts. Soak on the rev198 basis
  23 December 2026: 345.41 minutes across four continuous booth
  sessions (longest 119.9 minutes), 310 matches, zero page/console
  errors, no game crash; sessions ended by test-VM restarts.
- Trailer/workflow videos and screenshots remain the labelled
  rev198 cuts/captures; rev199 is panel/bubble/label layout only.

## rev198 — live 21 December 2026 (v9.4.15-rev198)

- Circle Drop is keyboard-readable now: big white key letters inside
  the falling notes, the target rings, the GET READY preview and the
  bottom pads (P1 A S D F, P2 H J K L). The bottom-pad letters always
  show, including after a pad click switches the last input to touch
  (before, they fell back to a dot). Notes stay coloured per lane;
  only the letters are white. Colorblind shape glyphs stay as a small
  label under the pad letter. Gameplay, BPM and scoring unchanged.
- Version meta `9.4.15-rev198`, index md5 `e4397458b84d489dc76710cae6bdf5c6`,
  service-worker cache rev198, coach card rev140 unchanged.
- Verified on rev198: `npm run test:quick` = 5 passed, 0 failed
  (21 December 2026); deterministic Circle Drop screenshots at
  1280x720 (pads, rings and falling notes all lettered, zero page
  errors). Full `npm test` (with `audit-overlap`) was last run on the
  rev197 basis: 6 passed, 0 failed, 1438 checks.
- Videos synced 21 December 2026: rev198 trailer https://youtu.be/-uYeI4u4TUc and
  AI Workflow Story https://youtu.be/l0BEaqWGHXU are public, showing the Circle Drop key
  letters; the rev197 cuts are superseded.
- Honest limits unchanged: headless and solo playtest only so far;
  physical booth/gamepad/QR/two-phone proof still unproven; CI
  workflow file still not on GitHub main (token has no `workflow`
  scope), so the badge is not active.

## rev197 — live 20 December 2026 (v9.4.14-rev197)

- The rev191–rev197 chain below went live together on
  20 December 2026 at https://ilhambuilds.github.io/hype-call/
  (version meta `9.4.14-rev197`, index md5
  `13b01b7aa35874f01f243b7f7bc7a46c`, service-worker cache rev197,
  coach card rev140 unchanged; main commit `c320d456`, parent
  rev190). Gameplay, BPM and scoring are unchanged from rev190;
  the chain is console-clean, Booth Clean, anonymous playtest log,
  `npm test`, KOTH phone/leaderboard/FOXY fixes, weak-phone
  performance, decorative-particle removal, single-channel FOXY
  hype-burst voice, and the visible Cloud9 center emblem.
- Verified on rev197: `npm run test:quick` = 5 passed, 0 failed
  (20 December 2026); `audit-overlap` = 1438 checks passed,
  0 failures. Full `npm test` runs 6 suites (quick 5 + audit).
- Videos synced 20 December 2026: rev197 trailer and
  AI Workflow Story went public then, replacing the rev190 cuts
  (superseded by the rev198 cuts above on 21 December 2026).
  Not done yet, stated plainly: the CI workflow file
  (`.github/workflows/test.yml`) is prepared locally but has not
  reached GitHub main (push token has no `workflow` scope), so
  GitHub Actions has not run it and the README badge is not active
  yet.
- Honest limits unchanged: headless and solo playtest only so far;
  physical Infinix lag feel, a real QR camera scan, two phones on
  one hotspot, a real booth monitor, a physical gamepad and a
  people playtest at a real booth are still unproven.

## rev197 (shipped in rev197, live 20 December 2026): Cloud9 center logo visible again

- Center emblem was effectively missing in gameplay: q5 white mark at y112
  sat under the SHARED HYPE pill and white clouds; portrait attract emblem
  sat behind the lane panels.
- Desktop gameplay emblem now in the gap between lanes (y205, r30) with its
  blue disc drawn full-res in flags() above the background clouds; portrait
  emblem in the center gap between panels (y320, r14) for attract + gameplay.
- Verified by deterministic screenshots: attract + beat at 1280x720 and
  390x844, logo visible center in all four, zero page errors.
- Visual only; gameplay/BPM/scoring/storage unchanged. Shipped
  live as rev197 on 20 December 2026. Service-worker cache rev197.

## rev196 (shipped in rev197, live 20 December 2026): FOXY hype-burst voice never doubles

- Basis: rev195 below. At the time this was a local candidate on
  top of live rev190; it shipped live inside rev197 on
  20 December 2026. YouTube videos are public (rev198 cuts, see top).
- Bug (Ilham, physical phone): FOXY voice often doubled / overlapped
  at hype burst. Cause: the crowd-burst line played on a separate
  Audio element while the main FOXY line kept speaking.
- Fix: one FOXY voice channel. Burst interrupts the current line on
  the same foxAudio (also during beat), a burst line already speaking
  is skipped instead of restarted, and queued burst duplicates are
  dropped. Cheer SFX, gameplay, BPM and scoring unchanged.
- Tests: new `tests/fox-burst-single-voice-rev196.mjs` (burst over a
  speaking line, repeat burst from the other side, queued-duplicate
  purge, burst from silence, static no-second-Audio guard).
  Service-worker cache rev196.
- Not verified: physical Infinix speaker check by Ilham.

## rev195 (shipped in rev197, live 20 December 2026): decorative/UI particles removed, lamps and crowd remain

- Basis: rev194 below. At the time this was a local candidate on
  top of live rev190; it shipped live inside rev197 on
  20 December 2026. YouTube videos are public (rev198 cuts, see top).
- Removed on every device and performance mode, including FULL:
  splash sparkles/doodles, title and lane-end doodles, hit-pop
  doodles, crowd doodle bursts, confetti/celebration particles,
  gold rain, combo flames, falling end-screen doodles, ambient
  theme dust/particles, arena particle rings, hit shockwave and
  tap ripple. Text pops and button press feedback remain.
- Kept deliberately: lamp scenery objects, stage/spotlight beams,
  edge light glow, note glow, crowd bodies, crowd flags and held
  lightsticks. Gameplay/BPM/scoring/storage unchanged.
- Tests: new `tests/particles-removed-rev195.mjs` forces every old
  particle source in FULL on PC + portrait and asserts zero live
  particles/flames, zero splash particle nodes, and lamp/crowd/
  lightstick systems still present. Screenshots:
  `docs/screenshots/particles-removed-rev195-splash.png`,
  `particles-removed-rev195-pc.png`,
  `particles-removed-rev195-portrait.png`.
  Service-worker cache rev195.
- Not verified: physical Infinix frame rate or speaker volume.

## rev194 (shipped in rev197, live 20 December 2026): KOTH phone overlap, FOXY dubbing/leaderboard, weak-phone performance

- Basis: rev193 below. At the time this was a local candidate on
  top of live rev190; it shipped live inside rev197 on
  20 December 2026. YouTube videos are public (rev198 cuts, see top).
- Booth attract KOTH-live on phones (Ilham's screenshots, champion
  ILH x2, empty queue): FOXY speech bubble no longer covers the
  KOTH CHAMPION banner in portrait (hidden in KOTH-live portrait,
  like landscape); step 3 reads FIRST TO 2 WINS instead of wrapping
  FIRST TO 2 (QUICK); locked KOTH LIVE button is opaque and readable
  instead of ghosting the crowd through it; landscape queue status
  is compact (ILH x2 | QUEUE 0/8: EMPTY — WAITING) so it no longer
  ellipsizes, and queue/menu no longer touch.
- KOTH win: a defending champion now gets a FOXY dubbing line
  (champion/match-win lines) — before, hillNext suppressed every
  line, so a successful defence was silent. A new champion keeps
  the new-champion lines.
- End leaderboard: the winner row is highlighted, and a winner
  ranked below 5 still appears in the last row with their real
  rank instead of vanishing from the TOP 5. FOXY is drawn whole on
  the portrait end screen (header, even with the poster card) and
  clear of the QR label and menu buttons in landscape; end panels
  are opaque so sponsor flags do not ghost through.
- Weak-phone performance / reduce motion: the static reduce-motion
  background is no longer rebuilt 30x/second (rebuild once per
  theme/size/mode; LOW/POTATO rebuild at most 15x/second), attract
  and end screens draw at most 30 fps on weak phones (beat gameplay
  stays full rate), the FOXY bubble no longer forces layout every
  frame, and the crowd sprite cache evicts partially instead of
  clearing all at once. Gameplay/BPM/scoring unchanged.
- Tests: new `tests/koth-end-rev194.mjs` (defending-champion dubbing
  line, winner rank-6 row drawn, FOXY whole and clear of buttons in
  portrait + landscape, reduce-motion bg rebuilds 0x in 3 s) and
  `audit-overlap.mjs` now covers KOTH-live phones 390x844, 360x800,
  844x390, 915x412 with every attract bubble line. Screenshots:
  `docs/screenshots/booth-clean-after-koth-390x844.png`,
  `booth-clean-after-koth-844x390.png`, `koth-end-rev194-portrait.png`,
  `koth-end-rev194-landscape.png`. Service-worker cache rev194.
- Not verified: physical Infinix frame rate, real-speaker FOXY
  dubbing audibility, gamepad, QR camera, booth monitor.

## rev193 (shipped in rev197, live 20 December 2026): playtest log + npm test/CI + JetBrains proof

- Basis: rev192 Booth Clean below (which already carries rev191
  console-clean and the tidy docs layout). At the time this was a
  local candidate on top of live rev190; it shipped live inside
  rev197 on 20 December 2026.
- Anonymous playtest log: one row per finished match
  in `hc_playtest` localStorage (cap 1000, own key so booth reset /
  leaderboard clear never touches it): timestamp, mode 2P/CPU, booth,
  KOTH, quick, difficulty, beat style, duration, rounds, score,
  sudden death, winner side, both accuracies, attract-tap to first
  CALL seconds, rematch pressed, idle reset, device class, avg FPS.
  No names or initials. Operator panel PLAYTEST LOG section shows
  count, avg/median/max duration, rematch rate and tap-to-CALL avg,
  with EXPORT PLAYTEST CSV and CLEAR PLAYTEST LOG (in-page confirm).
  People-playtest template: `docs/playtest/PLAYTEST-PEOPLE.md`
  (not yet run; every value "not measured").
- One-command tests: `package.json` (`npm test`,
  `npm run test:quick`, `npm run serve`), `tests/run-all.mjs` runs
  console-clean + playtest-log + audit-overlap and prints
  "N passed, M failed, T s"; historical rev142/rev143 and archive
  probes stay as record, excluded (they assert old build metas).
  CI: `.github/workflows/test.yml` (ubuntu-24.04, Node 20, Playwright
  Chromium, `npm test`); as of 20 December 2026 the workflow file
  still has not reached GitHub main (push token has no `workflow`
  scope), so Actions has not run it and the README badge is not
  active yet.
  Service-worker cache rev193; gameplay/BPM/scoring unchanged.
- JetBrains proof: shared WebStorm run configurations
  in `.run/` (Serve locally, All tests, Overlap audit, Playtest log
  test) and an unchecked checklist for Ilham in
  `docs/JETBRAINS_WORKFLOW.md`. Junie history unchanged: early
  versions to rev13, quota out 5 December 2026, nothing after that
  claimed as Junie.
- Verified headless (Muse, 19 December 2026): `npm test` =
  3 passed, 0 failed, 99 s at that stage (the suite later grew to
  6; console-clean 4/4 zero console errors;
  playtest-log 9/9: 3 simulated matches -> 3 CSV rows, no name
  column, escaping, stats, cap, survives reload, operator stats,
  screenshot `docs/screenshots/playtest-log-operator.png`;
  audit-overlap 680 checks at that stage, 0 failures; the audit
  later grew with the rev194 KOTH-phone cases to 1438 checks).
  Not verified: real people, Infinix, QR camera, gamepad, booth
  monitor, WebStorm run configs in Ilham's own WebStorm, CI run on
  GitHub (workflow file still not on GitHub main, see above).

## rev192 (shipped in rev197, live 20 December 2026): Booth Clean + overlap fixes

- Basis: rev191 console-clean (local commit `e3d72d7`: gate booth server
  `/api/info` probe to localhost/private LAN/`.local` hosts so public
  GitHub Pages has zero 404 console errors; phone-vs-phone mabar
  detection preserved on booth LAN) combined with the slim tidy docs
  layout. Rev191 was never released separately; rev192 shipped live
  inside rev197 on 20 December 2026.
- Booth Clean is now the default attract layout in `?booth=1`
  (operator toggle BOOTH CLEAN in the operator panel, persisted;
  `?clean=0`/`?clean=1` override): title, one-line pitch, centered
  3-step how-to, big QUICK DUEL, KOTH champion pill, and secondary
  cards (twist wheel, wild card, call triangle, KOTH, booth
  challenge, beat tip) in a slow rotating carousel, one at a time.
  Attract lane previews are hidden in Booth Clean; FOXY (whole,
  closed happy eyes) and the moving crowd stay. All features remain
  reachable (MORE drawer, KOTH queue form replaces the carousel when
  live, operator panel). Gameplay, BPM, scoring and storage are
  unchanged; service-worker cache is rev192.
- Overlap fixes in all modes: twist-wheel segment labels shortened
  and fitted inside their segment (GOLD/FAST/STORM/ECHO; full
  GOLDEN RUSH / DOUBLE TIME names still land below the wheel),
  wild-card description no longer touches CROWD PICK, wheel pointer
  clears the ROUND header, FOXY's speech bubble sits below the
  JetBrains flag instead of covering it, and the CLOUD9 x JETBRAINS
  event box moved off the BEAT pads to the left rail (hidden in
  Booth Clean, where the carousel carries the booth-challenge card).
- Verified headless (Muse, 19 December 2026):
  `node tests/audit-overlap.mjs --shots=before` on the rev191 basis
  failed with 16 failures (bubble over JetBrains flag, steps over
  flags at 1920x1080/390x844, DOUBLE label clipped, 1080p button /
  carousel size); `--shots=after` on rev192 passed 680 checks then
  (1438 by rev197 after the rev194 KOTH-phone cases),
  0 failures across 1280x720, 1366x768, 1920x1080, 390x844 and
  844x390 booth attract, KOTH-live attract, longest FOXY bubble and
  the forced twist-wheel intro. Before/after screenshots:
  `docs/screenshots/booth-clean-before-*.png` and
  `booth-clean-after-*.png`. Console-clean harness passes 4/4
  (standard/booth/board/card, zero console errors on a public host,
  local probe preserved). Operator toggle, persistence, drawer,
  carousel rotation, QUICK DUEL start and standard-mode layout were
  probe-verified with 0 page errors. The historical rev143 booth /
  operator-controls harnesses show the same pre-existing failures on
  rev192 as on the rev190 basis (stale meta check, banner timing,
  force-end click timeout); no new failure was introduced.
  Not verified: physical Infinix, real booth monitor at 3 m, real
  people, physical gamepad, QR camera scan.

## Release notes history (archive — superseded by rev197 above)

Everything below this heading is the historical record as written
at the time (rev190 and earlier). Statements like "current live
build rev190" were true on their dates and are kept as history;
the current live build is rev198, see the top of this file.

# Release notes draft — HYPE CALL v9.4.7 rev190 (archive, superseded by rev197)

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

Screenshots for this release: `docs/screenshots/booth-attract.webp`,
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


## Archive — former README (pre-tidy, preserved in full)

# HYPE CALL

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
- 🎬 **Demo trailer:** https://youtu.be/fT1UCJBCwIM (HD, public, rev190)
- 🤖 **AI Workflow Story:** https://youtu.be/mPN0CvgLuqQ (HD, public, rev190)

![HYPE CALL rev190 booth attract screen with 1-tap QUICK DUEL](docs/screenshots/booth-attract.webp)

| ![rev190 CALL phase with counter-triangle badge](docs/screenshots/call.webp) | ![rev190 BEAT phase](docs/screenshots/beat.webp) | ![rev190 second-monitor leaderboard](docs/screenshots/board.webp) |
|---|---|---|
| CALL phase (rev190) | BEAT phase (rev190) | Leaderboard board (rev190) |

![rev190 Circle Drop beat style](docs/screenshots/circle.webp)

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

Current live build: **v9.4.7 rev190** (game, 19 December 2026, index
md5 `8f84e1e9de5c1bacf4d93713dcc03909`, version meta `9.4.7-rev190`,
service-worker cache rev190) + coach card **rev140** (unchanged) — one
self-contained HTML file, about **4.8 MB** (4,759,137 bytes), plus
`sw.js`, `manifest.webmanifest` and `card.html` (~362 KB). The rev189g
build below it (4,754,517 bytes) is archive history, documented
in the archive banner at the top of this file; the live game and
sw.js cache were verified at rev190 on 19 December 2026. Once loaded it needs no internet to play.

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
  `card.html` is cached too (service-worker cache rev190; index.html +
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
- **Rev188–rev190 chain (current line):** doodle crowd, splash FOXY and smooth Classic notes (rev189b–rev189f, Bash.tv polish), FOXY pose lock and portrait/landscape layout fixes (rev189g, archive), then celah fixes, HARD portrait spacing, operator-panel fixes, FOXY point-wave-point loop and pure sudden-death chiptune for EASY/NORMAL (rev190, live — see banner).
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
  `rev190`.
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
`9.4.3-rev186`, card.html rev140): rev185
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
  WebStorm build is claimed for rev189g/rev190. Rev190 is the current
  live build, docs/videos/Devpost synced; card.html stays rev140.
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

- **rev188–rev190 + card rev140** (18–19 Dec 2026, rev190 live; rev189g archive): rev188 polished through rev189b–rev189f with the AI bot inside Bash.tv (doodle crowd, splash FOXY, glowing/smooth Classic notes), rev189g FOXY sad → point → motivating wave pose lock on CPU loss plus portrait poster/QR and landscape tutorial layout (archive, gameplay/BPM/scoring/storage unchanged from rev189f); rev190 celah/audit fixes, HARD portrait note spacing, operator-panel scroll/comment-leak fixes, FOXY point-wave-point loop and GAME OVER title on CPU loss, pure sudden-death chiptune rhythm for the 10 EASY/NORMAL songs at unchanged BPM (live — see banner). Numbering note: the abandoned 17 Dec rev187–rev207 crowd/mouth previews are a separate preview chain and never went live; this rev188–rev190 chain is the live line.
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
  errors; gameplay unchanged). Service-worker cache rev190 (current); card.html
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
