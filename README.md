# HYPE CALL

**Two coaches. One beat. First to three rounds.**

HYPE CALL is a 2-player esports beat duel built for the event floor: two coaches
face off in short rounds of tactical calls and rhythm taps. A full match lasts
60–100 seconds, resets cleanly between players, and keeps a local leaderboard
for the booth.

Built for **Cloud9 x JetBrains: Sky's The Limit Hackathon 2026 — Category 3,
Event Mini Game**.

Play it here: https://ilhambuilds.github.io/hype-call/

Current version: **v9.3.0** — one self-contained HTML file, about 4.5 MB, no install, no internet needed once loaded.

![HYPE CALL gameplay — one full round: CALL, BEAT, result](docs/gifs/gameplay-round1.gif)

**Play in 60 seconds, no install:** https://ilhambuilds.github.io/hype-call/

| ![Attract screen, CLOUD9 theme](docs/screenshots/01-menu.png) | ![CALL and BEAT phases](docs/screenshots/02-call-beat.png) | ![End screen and leaderboard](docs/screenshots/03-result.png) |
|---|---|---|
| Attract screen (CLOUD9 theme) | CALL + BEAT | End screen + leaderboard |

## Play in 60 Seconds

1. Open the link above and press PLAY.
2. Enter your 3-letter arcade initials.
3. Pick a CALL — RUSH, FAKE or HOLD.
4. Tap the beat button exactly on the yellow line.
5. Win 3 rounds to become Coach of the Booth.

## How to play

Each round has two phases:

1. **CALL phase (5 seconds).** A situation card appears with a scout report.
   Each coach picks one call:
   - **RUSH** beats **FAKE**
   - **FAKE** beats **HOLD**
   - **HOLD** beats **RUSH**
   - Winning the call gives **+200 hype** and a **33% wider timing window**
     for the beat phase — and since v8.9.12 a real edge in the next beat:
     the winner gets **+2 guaranteed golden notes** in their lane, the
     loser gets a **~25% denser note pattern**. No edge on a drawn call or
     in sudden death.
2. **BEAT phase (10 seconds).** Notes travel down each coach's lane on a
   synth track whose tempo follows the difficulty — EASY 100 BPM, NORMAL
   120 BPM, HARD 140 BPM (sudden death 160 BPM). Tap the beat button exactly on the line:
   - **Perfect (±45 ms): 100 hype** (60 ms with the call edge)
   - **Good (±90 ms): 50 hype** (120 ms with the call edge)
   - **Miss:** breaks your combo. Combos multiply hype (x1 / x2 / x3).

The hype meter decides the round. **First to win 3 rounds becomes Coach of
the Booth.** At 2-2 the final round is **SUDDEN DEATH** — a faster beat,
winner takes the match.

Before the match, enter 3-letter arcade initials at the name screen — the
local leaderboard keeps the Top 10 coaches (Top 5 on the end screen, Top 10
in board mode), with per-round accuracy, best combo and peak hype shown on
the end screen. The board starts empty and fills from real players — no
seeded defaults.

## Features

- **10 synth arrangements, tempo set by difficulty (EASY 100 / NORMAL 120 / HARD 140 BPM)** (WebAudio, no audio files), shuffled at random
  each round (never the same song twice in a row) and selectable in the pause menu.
- **AI coach** with three difficulty levels — EASY (~50%), NORMAL (~70%),
  HARD (~90%) — and it adapts: it learns your favourite call and shifts
  its timing to your weak side. Playing alone? If Player 2 does not join
  within 15 seconds at the name screen, an AI coach jumps in automatically.
- **Two humans, one phone:** both coaches play on the same screen, each
  with their own lane and beat button.
- **FOXY, the coach mascot**, with pixel trophies and medals on the end
  screen, and a pixel-art crowd that reacts to the match.
- **Golden notes** (2 per round, +2 more for the call winner; up to 6 on
  GOLDEN RUSH) worth double hype, **instant
  rematch**, **career stats** (matches, wins, best combo, best accuracy,
  total Perfects), and a **theme shuffle every round** (random, never the same theme twice in a row).
- **Chiptune commentator**: arcade beeps call the match (round wins,
  comebacks, sudden death). The pixel crowd reacts to the gameplay —
  hype rises from calls, perfects and bursts, no microphone needed
  (the crowd mic was removed in v9.0).
- **King of the Hill**: the winner stays as champion, the loser is replaced
  by the next challenger in the queue — built for the event floor. Up to 8
  coaches can join the queue from the name screen; when the champion wins,
  a 3-second NEXT CHALLENGER countdown brings the next player in. The
  champion's streak is tracked, and the champion can be removed from the
  board (with confirmation) when the booth needs a reset.
- **Coach card (`card.html`)**: after a match, the end screen shows a QR code
  linking to a shareable coach card with your match stats — a winner card for
  every winner, a champion card with crown and streak for King of the Hill only.
  The card uses the pixel font (Press Start 2P) and has PRINT and DOWNLOAD PNG
  buttons, so a winner can take it home.
- **Hype Burst**: max out the hype meter and the screen erupts — particle
  burst, jumping crowd, flashing banner. Notes glow, hits spark.
- **Attract mode**: leave the game alone for 9 seconds and it starts a
  silent auto-demo (~9 s), then cycles through the champion board and a
  call-to-action (~24 s loop) — the booth sells itself while nobody is
  playing. Any tap goes straight to the name screen.
- **Wild card (one per match)**: a card is drawn at match start and changes
  one rule for the whole match — DOUBLE HYPE (all hype x2, x4 with a
  jackpot round), SPEED UP (base difficulty +10 BPM), GOLD FEVER (more gold notes),
  SILENT NIGHT (no music), or HYPE STORM (hype x1.5). Shown as a banner
  at match start and a persistent HUD label.
- **Mystery round**: one round per match hides its twist — the wheel shows
  `?` and the intro reads `MYSTERY ROUND` — until the round starts and
  the twist is revealed. Never the jackpot round, never sudden death.
- **FOXY challenge**: at the start of round 2, FOXY issues one random
  challenge (5 perfects in a row, 10 notes with no miss, or 2 call wins
  in a row) for bonus hype (+50 / +100). Text bubble only, no new voice.
- **FOXY speaks 28 lines** (3 pitch variants each, 12 fps lip-sync):
  opening, round win/loss, sudden death, champion, burst, match win, and
  the loss rematch dare — line 3 ('Play it now — if you dare') was retired
  in v9.3.0 and replaced by three alternating lines ('Ready? Let's see what
  you've got!' / 'Hit play and show me your moves!' / 'Maybe you can try
  again for the best!', the last added in rev16).
- **Colorblind mode**: a settings toggle (or `?cb=1`) swaps the palette
  (cyan #00E5FF → blue #0072B2, magenta #FF2E9A → amber #E69F00) and adds
  shapes to the CALL buttons (▲ ■ ◆) and lane patterns.
- **Offline**: a service worker (`sw.js`) + manifest cache the game after
  the first load — the single file makes zero network requests while
  playing, so it runs with no internet at all.
- **51 situation cards**, **25 arena themes** including the official
  Cloud9 theme (the default theme, and the one the booth cycles back to
  between visitors).
- **Adaptive performance**: the game watches its own frame rate and drops
  to a light mode on weak devices, so the beat stays on time even on a
  low-end phone.
- **v8.9.1**: LOW automatically lightens audio on weak devices to prevent crackling.
- **v8.9.2**: hit pop removed — it stacked during combos and crackled on weak phones; hit feedback stays via the hit tone, `sfx(4)` and the PERFECT/GOOD pops.
- **v8.9.3**: FOXY maskot resmi sebagai cutout transparan (sumber frame video trailer; webp resmi menyusul), bisa disentuh + bubble acak, animasi idle/cheer/sad; tetap satu file HTML offline.
- **v8.9.4**: Cutout FOXY dari frame video trailer (v8.9.3, cutout yang sama dengan preview yang disukai ilham); tiga kalimat suara pb1_cartoon_08 (badut, hangat, playful) di awal match, menang ronde, dan akhir match dengan lip-sync keyframe JSON precomputed + bubble, tidak pernah saat beat. Animasi 12 fps mencakup pop-in overshoot, napas idle, bounce beat, miring pada emphasis, dan pendekatan follow-through lewat rotasi sprite; follow-through lengan/megafon terpisah dilewati karena cutout datar, dan kedip dilewati karena mata referensi sudah berupa busur tertutup ^^. Doodle tema tetap tampil di LOW sebagai snapshot statis yang di-cache per tema.
- **v8.9.6**: Dubbing tiap kalimat dibuat 3 varian pitch (normal, +1 semitone, -1 semitone, rubberband tanpa ubah tempo; dipilih acak, tidak berulang dua kali berturut-turut). Doodle splash kini tetap tampil walau sistem mengaktifkan prefers-reduced-motion (sebelumnya disembunyikan aturan display:none — itu penyebab doodle tidak muncul di PC warnet). Mulut FOXY dipisah jalurnya — mulut di semua momen bicara/idle kembali ke perilaku v8.9.4 (cover bulu + senyum tipis saat tertutup; mulut v8.9.5 yang 'closed = tidak digambar' bikin mulut tawa sprite selalu terbuka saat FOXY bicara di opening); mulut pixel-art v8.9.5 hanya dipakai di layar akhir match. Dubbing game kembali ke tiga kalimat asli v8.9.4 ('First to three rounds. Beat me if you can.' / 'The crowd is on fire. Your move, coach.' / 'Play it now — if you dare.', suara + lip-sync keyframes asli); Set A dipakai untuk narasi trailer.
- **v8.9.7**: Mulut FOXY di layar akhir diperbaiki (closed shape kini digambar, fur-cover menutupi tawa sprite; lip-sync kini buka-tutup); dubbing kembali ke tiga kalimat asli v8.9.4 dengan 3 varian pitch per kalimat; doodle splash tetap tampil walau prefers-reduced-motion aktif.
- **v8.9.5**: Tiga kalimat FOXY diganti ke Set A (pb1_cartoon_08, speed 105, satu sesi) — opening di awal round 1, host di akhir ronde, closing di akhir match; mulut akhir match digambar ulang sebagai pixel-art (tanpa elips hitam tempelan; closed = piksel sprite asli); timer entry inisial 10→15 dtk; doodle permanen di splash pembuka; kartu coach QR di layar akhir (basic untuk semua pemenang, champion + mahkota + streak hanya KOTH; LEGENDARY untuk champion HARD) + halaman card.html.
- **v9.3.0**: Surprises in every match. Attract mode (auto-demo after 9 s
  idle, ~24 s cycle), King of the Hill hardening (queue up to 8, champion
  deletable, NEXT CHALLENGER countdown), 13 new FOXY lines (13–25) plus
  line 3 retired and replaced by lines 26–28 (line 28 added in rev16),
  colorblind mode, offline
  service worker + manifest, and three per-match surprises: a wild card
  (5 cards), a mystery round (twist hidden as `???`), and a FOXY challenge
  in round 2. The crowd mic is gone — hype now comes from gameplay only.
  The coach card got the pixel font and PRINT + DOWNLOAD PNG buttons.
  Match music (rev27) is 10 synthesized chiptune patterns on the music1
  model — the original music1 (kept for HARD + sudden death), 5 new
  bouncy patterns (Sunny Meadow, Honey Bounce, Pollen Pop,
  Buzzing Fields, Sunflower Dance) and 4 new patterns (Drive, Groove,
  Hero, Night), all code, not recordings. The music follows the current
  theme: each of the 25 themes maps to a vibe group (bright, bouncy,
  energetic, groovy, heroic, dark) and EASY and NORMAL roll the
  chiptunes of that theme's group from a shuffled deck, a different
  pattern each round; HARD and sudden death keep the original music1.
  The pause-menu SONG picker chooses one pattern (AUTO + 5 bee names +
  Drive/Groove/Hero/Night + Original) and overrides everything. The lead
  melody (trumpet) is clearer in the mix now — same music1 lead sound,
  gain lifted modestly so it sits above the bass and drums without
  dominating. The rev24 patterns (music2-20) are gone; the menu track (Chip
  Tune Beat) is kept and still plays during the demo. rev25 (7 December
  2026) fixes the 2-player end-screen FOXY line: a 2-player win now plays
  line 12 'You're the winner!' exactly, and line 28 'Maybe you can try
  again for the best' moves from the 2-player end screen to round 1 of
  the rematch — a 2-player loss now plays rematch line 26 or 27 on the
  end screen instead, while vs CPU keeps the old rematch cycle [28,26,27]
  on the end screen. rev26 (7 December 2026) fixes the 2-player
  end-screen headline: a 2-player win now shows 'You're the winner!' at
  the top of the end screen (it used to say 'GAME OVER' even when you
  won), matching the FOXY line from rev25; a 2-player loss still shows
  'GAME OVER'. rev27 (7 December 2026) adds 4 new chiptune patterns
  (Drive, Groove, Hero, Night), maps all 10 chiptune patterns to the
  25 themes by vibe so the music fits the current theme, and makes the
  lead melody (trumpet) clearer in the mix. File size about 4.5 MB.
  Junie ran out of quota
  during this release, so the last fourteen revisions were built directly
  (see Tools used).
- **v8.9.12**: Call ubah beat. Pemenang CALL kini dapat keunggulan nyata di
  BEAT berikutnya: +2 golden note dijamin di lane-nya (di atas spawn normal,
  tetap +200 hype + window 33% lebih lebar), yang kalah dapat pola note
  ~25% lebih rapat. Efek hanya untuk beat yang langsung setelah call itu —
  menang call 2x berturut-turut tidak menumpuk bonus. Tidak ada edge saat
  call seri (DRAW) atau di sudden death 2-2. Edge terlihat di layar: pill
  "CALL EDGE +2 GOLD" di atas lane pemenang dan "CALL EDGE DENSER BEAT" di
  atas lane yang kalah saat beat, plus baris "+2 GOLD NEXT BEAT" di layar
  reveal dan "CALL EDGE: …" di layar ready. Aturan tetap: first-to-3,
  RUSH > FAKE > HOLD > RUSH, 120 BPM dasar, sudden death 160 BPM, twist
  v8.9.11, lagu/tema/pola acak, suara arcade.
- **v8.9.11**: Arcade rame + pola acak. Suara crowd sintetis (WebAudio, tanpa file audio, tanpa loop) hanya di momen besar: sorak crowd saat HYPE BURST, menang ronde, menang match, sudden death mulai, dan kombo x10/x15/x20; fanfare menang match; jingle tiap 10 PERFECT beruntun. Tiap ronde: lagu diacak, tema diacak, 1 twist dadakan (GOLDEN RUSH / DOUBLE TIME 130 BPM / SILENT BEAT / HYPE STORM, sama untuk kedua pemain, diumumkan lewat banner), dan pola note baru yang diacak — tidak ada yang berulang dua ronde berturut-turut. Sudden death tetap 160 BPM tanpa twist. Aturan tetap: first-to-3, RUSH > FAKE > HOLD > RUSH, 120 BPM dasar, window PERFECT/GOOD, KOTH, leaderboard.
- **v8.9.10**: Empat kalimat FOXY baru (pb1_cartoon_08, pola sama seperti tiga kalimat lama: 3 varian pitch per kalimat — normal, +1 semitone, -1 semitone via rubberband tanpa ubah tempo; dipilih acak, tidak berulang dua kali berturut-turut; lip-sync keyframes 12 fps). Menang ronde → "Nice call, coach. The crowd loved that."; kalah ronde → "Ouch. The crowd felt that one." (keduanya menggantikan kalimat lama "The crowd is on fire. Your move, coach." di layar resolve — audio kalimat lama tetap tersimpan di file, hanya tidak lagi dipanggil; round seri diam). Skor 2-2 → "Tied at two. Now it gets fun." sekali sebelum round sudden death. Jadi champion hill (KOTH) → "Champion! The hill is yours." lalu kalimat penutup lama. Kalimat pembuka round 1 dan penutup akhir match tidak berubah.
- **v8.9.9**: Penanda versi disatukan (file game, metadata, dan README semua membaca v8.9.9); timer layar inisial didokumentasikan 15 detik; skor bawaan arcade di leaderboard kini bertag DEMO (layar akhir dan board mode); round seri kini DRAW — tidak ada poin, round diulang (sebelumnya Pemain 1 selalu menang seri). QR kartu digedein + modul integer (perbaikan v8.9.8 dilipat ke rilis ini, v8.9.8 tidak pernah rilis sendiri). Docs batch: `TESTING.md` + 41 logic tests, `docs/DESIGN_DECISIONS.md`, README gameplay GIF + screenshots, coach-card explanation, "10 tracks" clarified to 10 synth arrangements at one 120 BPM tempo.
- Match-win whistle and synth hit sounds, all synthesized live in WebAudio.
- **Booth mode** (`?booth=1`): first to 2 rounds, auto-reset for the event
  floor with a "STILL THERE? RESET IN n" warning, fullscreen and wake
  lock. **Board mode** (`?board=1`): live Top 10 on a second monitor.

## Controls

| | Calls | Beat |
|---|---|---|
| Player 1 (cyan) | A / S / D | F |
| Player 2 (magenta) | J / K / L | H |

- Touch: on-screen buttons (calls on top, big beat button below).
- `Space` / `Enter`: start, skip, continue.
- `H`: how to play. `T`: change theme.
- Optional 4-tap calibration is available in Settings to measure audio latency.

## Booth setup

1. Open `index.html` in Chrome — or the link above. The game is a single
   self-contained HTML file: no install, no internet needed.
2. On a second monitor, open the same page with `?board=1` in the address
   bar. It shows the live Top 10 leaderboard and the current match status.
3. That is it. Matches auto-reset to the attract screen, so the next
   players can walk up and press PLAY.

## Tools used

- **JetBrains Junie (AI coding agent)** — used for the v7.4 polish pass
  (first-10-seconds clarity, countdown fix, HARD bot tuning, official
  JetBrains logo), the v7.5 features (crowd mic, adaptive bot, live
  commentator), the v7.8 features (King of the Hill, Hype Burst,
  Cloud9 theme, crowd doodle polish, particles, glowing notes), the
  v8.4 FOXY redraw and the v8.5 performance fixes (adaptive LOW
  detector, backing-store cap, portrait layout fixes), and the v8.9
  bugfixes (Cloud9 logo no longer covers titles, calibration optional,
  How-to as 3 icons), the v9.0 attract mode, King of the Hill hardening
  and FOXY lines 13–25, and the v9.3.0 line-3 replacement (lines 26–27)
  and line 28. Run under the
  hackathon's JetBrains AI Ultimate licence, redeemed 1 December 2026.
  Honest note: Junie's quota ran out on 5 December 2026, so the last fourteen
  revisions (rev14: 9 review fixes; rev15: wild card, mystery round,
  FOXY challenge; rev16: FOXY line 28 for the loss/rematch moment; rev17:
  fireworks only when a human wins; rev18: FOXY line 28 weighted to ~50%
  + no consecutive silent rounds; rev19: end screen waits for FOXY's line,
  per-difficulty BPM, rematch rolling cycle; rev20: service worker
  network-first so new deploys reach cached phones immediately; rev21:
  Chip Tune Beat menu music (CC0) on attract; rev22: per-difficulty match
  music tracks (CC0 / SheetSound free) replacing the synthesized match
  music; rev23: five rotating match tracks, tick+kick beat anchor, mix
  fix, demo sound; rev24: 20 transcribed chiptune patterns — melodies
  from the rev22 + rev23 tracks — per-round deck, SONG picker; rev25:
  2-player end-screen FOXY line fix — line 12 exactly on a 2-player win,
  line 28 moves to round 1 of a 2-player rematch, CPU rematch cycle
  unchanged; rev26: 2-player end-screen headline fix — 'You're the
  winner!' on a 2-player win — plus bouncy match music — 5 new bouncy
  patterns for EASY/NORMAL, original music1 kept for HARD + sudden death,
  SONG picker AUTO + 5 bee names + Original; rev27: 4 new chiptune
  patterns (Drive, Groove, Hero, Night), theme-matched match music for
  all 25 themes, clearer trumpet lead, SONG picker AUTO + 5 bee names +
  Drive/Groove/Hero/Night + Original) were built directly, without Junie. The Junie evidence
  for v7.4–rev13 is preserved in `.junie/`.
- **Claude (Anthropic)** — AI pair-programmer for the early builds
  (v1–v7.3): the game code was written with Claude from the author's
  design spec (mechanics, 120 BPM synth tracks, situation cards, neon
  esports look); and for v8.6 (light esports branding: 15 new situation
  cards, CLOUD9 as the default theme, booth theme cycling); for v8.7
  (booth theme lock per match, SOLO VS CPU button); and for v8.8
  (attract screen returns to the default theme after a match).
- Every version is verified in a real browser (full match lifecycle,
  CPU accuracy bands, live audio) and playtested on a real phone
  before it ships.
- Everything else is vanilla: one HTML file, Canvas 2D, and WebAudio.
  No frameworks, no external assets, no copied code.

## Verification

Every version is verified in a real browser before it ships (see "Tools used"
above). Numbers below are measured, not claimed:

- **Full match, headless (v8.9.9):** match won 3-0, 57 PERFECT, best combo
  x21, 0 page errors — in normal mode and in LOW mode (`?low=1`).
  (v8.9.7 verification: two full headless matches, same result.)
- **Dubbing, 4 kalimat baru (v8.9.10):** menang ronde → "Nice call, coach.
  The crowd loved that.", kalah ronde → "Ouch. The crowd felt that one.",
  skor 2-2 → "Tied at two. Now it gets fun." sekali, jadi champion hill →
  "Champion! The hill is yours." lalu kalimat penutup lama. Headless
  (semua 0 page errors): match normal 3-0 (57 PERFECT) dan LOW 3-0;
  match sudden death 3-2 (kalimat sudden death bunyi tepat 1x); match KOTH
  3-0, champion AAA streak 1 (kalimat champion bunyi 1x, lalu kalimat
  penutup). Kalimat lama 2 tidak pernah bunyi di resolve (audionya tetap
  tersimpan, masih bisa dipanggil langsung). Tiap kalimat baru punya 3
  varian pitch (normal / +1 / −1 semitone, rubberband tanpa ubah tempo);
  picker teruji 40x per kalimat: tidak ada ulang berurutan, semua varian
  muncul. Detail + log audio: `VERIFY.md` di work dir v8.9.10.
- **Arcade rame + pola acak (v8.9.11):** 5 match headless penuh (3 normal 3-0,
  1 LOW 3-0, 1 sudden death 3-2), 0 page error, `AudioContext` running.
  Lagu/tema/twist/pola tiap ronde tercatat di log — tidak ada yang berulang
  dua ronde berturut-turut, tidak ada urutan sekuensial; pola note berbeda
  tiap ronde (15-24 note). Sorak crowd (sfx 9) bunyi 13-22x per match,
  fanfare (sfx 10) 1x per match, jingle PERFECT streak (sfx 11) 3-7x per
  match; DOUBLE TIME terukur 130 BPM (BT 0.4615), sudden death 160 BPM
  (BT 0.375) tanpa twist, SILENT BEAT tidak menjadwalkan musik, HYPE STORM
  terukur 1,5x (`gainHype(0,100)` = 150 vs 100 normal). QR end screen
  ter-decode: `card.html?n=AAA&w=1&h=6600&a=100&b=19&s=0&m=1&c=0`.
  Detail + log ronde: `VERIFY.md` di work dir v8.9.11.
- **Call ubah beat (v8.9.12):** 5 match headless penuh (3 normal 3-0,
  1 LOW 3-0, 1 sudden death 3-2), 0 page error. Tiap ronde tercatat
  pemenang call + edge-nya: pemenang call selalu dapat tepat +2 gold
  (gold lane pemenang = gold dasar + 2, gold lane yang kalah = gold dasar),
  lane yang kalah selalu ~25% lebih rapat (densePct 24-28%, denseN =
  round(note dasar x 0,25)). DRAW (6 ronde di match asli, cw=-1) dan
  sudden death (r5 match SD, cw=1, BT 0.375) tidak punya edge — lane
  identik. Anti-snowball terbukti lewat probe langsung: pemain yang menang
  call 2x berturut-turut tetap goldBonus 2 dan densePct 24% (tidak dobel).
  Indikator CALL EDGE terlihat di screenshot beat: pill "CALL EDGE +2 GOLD"
  di atas lane pemenang dan "CALL EDGE DENSER BEAT" di atas lane yang
  kalah. QR end screen ter-decode:
  `card.html?n=AAA&w=1&h=7200&a=100&b=21&s=0&m=1&c=0`.
  Detail + log ronde: `VERIFY.md` di work dir v8.9.12.
- **v9.3.0 (6 December 2026):** logic suite 41/41 PASS (one benign flake
  in the unmodified harness — a HYPE STORM wild draw inflates 8 timing
  checks ~1 run in 5; the game is correct, the harness needs a
  `wild='none'` neutralisation); end-to-end 52/52 PASS plus an independent
  69/69 probe, 0 page errors; all 5 wild-card effects, the mystery
  hide/reveal, and all 3 FOXY-challenge completions measured live; the
  live site serves the verified file (md5-matched). No seeded leaderboard
  defaults remain — the board starts empty. rev16 (FOXY line 28, same day):
  syntax 5/5, logic 41/41, end-to-end 18 checks + 6 loss-flow checks ALL
  PASS, 0 page errors; FOX_LINES/FOX_DURATIONS 28/28, 83 audio blobs;
  the live file is md5-verified. rev17 (fireworks only on a human win,
  same day): 25/25 checks ALL PASS, 0 page errors — loss end: 0 live
  particles, lose sound sfx(7), GAME OVER headline; win end: 150 live
  particles (70 + 80 rain), win fanfare sfx(8); human-vs-human P2 win
  still celebrates; the live file is md5-verified. rev18 (FOXY line 28
  weighted + no consecutive silent rounds, same day): 23/23 checks ALL
  PASS, 0 page errors — line 28 played 12/25 losses (48%, weighted pool
  [26,27,28,28]), forced line 28 audio plays (currentTime advances,
  bubble text correct); twist distribution even over 120 rounds (gold 35,
  fast 34, silent 23, storm 28), silent rounds 25% (was 42.5%), 0
  consecutive silent-round pairs (was 23), SILENT NIGHT silences round 1
  only (7/7 matches '100'); win flow still celebrates (150 particles);
  the live file is md5-verified. rev19 (end screen waits for FOXY's line
  + per-difficulty BPM + rematch rolling cycle, same day): 42/42 checks
  ALL PASS, 0 page errors — loss end: rematch line 28 plays to completion
  (audio 3025/3060 ms) before the end screen leaves at ~9.1 s, and a
  forced 3840 ms line at ~8 s holds the end screen until ~12.1 s (the 9 s
  auto-transition now waits for `!foxSpeaking` in all cases, loss
  included); win end: win line 25 plays to completion (2614/2641 ms)
  before attract; KOTH champion line 21 completes before the NEXT
  CHALLENGER countdown; BPM measured by three independent signals (BD,
  recorded beat time, live kick intervals): EASY 100, NORMAL 120, HARD
  140 BPM, fast twist / SPEED UP = base +10 (NORMAL 130, HARD 150,
  EASY 110), sudden death still 160 BPM, and all note times sit on the
  beat grid (music and notes in sync); rematch dubbing is now a
  deterministic rolling cycle [28,26,27] starting at 28 — 9 losses
  played exactly 28,26,27,28,26,27,28,26,27, line 28 in 3/9, no line
  repeats, none silent; win flow still celebrates (150 particles);
  the live file is md5-verified. rev20 (service worker update delivery,
  same day): 24/24 checks ALL PASS, 0 page errors — the old SW was
  cache-first for index.html with a cache name pinned to the game version
  string 9.3.0, so rev14–rev19 never reached a phone that already had the
  game cached (closing the tab does not clear an origin-level SW
  registration); the new SW uses a rev20 cache name and fetches
  index.html network-first (revalidating with the server, falling back to
  the cache when offline), keeping skipWaiting + clients.claim and
  leaving card.html uncached; verified in headless Chromium against a
  staged old build: the stale version served after reload, then the new
  SW installed on the next navigation, purged the 9.3.0 cache, and the
  fresh rev19 served after one more reload; an index.html change then
  landed on a plain reload with no SW change; with the server down the
  game still loaded from the cache and reached attract; card.html is in
  no SW cache and still fetches from the network; rev19 game code
  untouched, the live sw.js is md5-verified. rev21 (Chip Tune Beat menu
  music, same day): 38/38 checks ALL PASS, 0 page errors — the CC0 track
  (1:55, 117 BPM, mono 64 kbps, embedded as a base64 data URI) plays on
  attract/how only after the first-tap audio unlock (no autoplay on load),
  loops (wrapped past the end and kept playing), stops when a match starts
  and resumes on return to attract, and runs alongside FOXY's attract
  dubbing without cutting it; match music (EASY 100 / NORMAL 120 / HARD
  140 BPM) and FOXY dubbing untouched, rev19 regression re-run 42/42;
  with the server down the game still loads from the cache and the menu
  track plays offline; the live file is md5-verified. rev22 (per-difficulty
  match music, same day): 35/35 checks ALL PASS, 0 page errors — a real
  track plays per difficulty (EASY Chiptune Gameboy Loop 100 BPM 0:38,
  NORMAL Long Chiptune Game Loop 120 BPM 1:04, HARD Level Select 140 BPM
  1:05, sudden death Boss Room 160 BPM 0:58; all CC0 / SheetSound free,
  mono 64 kbps, embedded as base64 data URIs), looping (EASY wrapped past
  the end and kept playing), switching to Boss Room at sudden death,
  pausing on silent rounds and resuming on the next non-silent round,
  stopping at match end and on quit, with the menu track resuming on
  attract; the synthesized match music is gone (the SONG button is removed
  from the pause menu) and the beat grid still follows difficulty BPM +
  twist (verified by the rev19 regression re-run 41/42 — the one miss is
  the old synth-kick check, obsolete now the music is a recorded track);
  FOXY line 28 still plays on the end screen; with the server down the
  game still loads from the cache and the tracks play offline (no audio
  fetches); the live file is md5-verified. rev23 (five rotating match
  tracks + tick+kick beat + demo sound, same day): 37/37 checks ALL PASS,
  0 page errors — five real tracks (Retro Dreamscape ~150 BPM 2:00,
  Nostalgic Pixel Journey ~108 BPM 1:44, Retro Heartbeat ~170 BPM 2:00,
  Pixelated Groove ~143 BPM 2:00, Nostalgic Beats ~123 BPM 2:00; all
  free, mono 64 kbps, embedded as base64 data URIs) rotate one per match
  in order (verified over 6 matches: rot0,rot1,rot2,rot3,rot4,rot0,
  persistent across reloads), the track stays fixed within a match, the
  old rev22 per-difficulty tracks are gone and the menu track is kept; a
  loud tick+kick beat sound (decoded once into an AudioBuffer, gain 1.0)
  plays on every beat (20 ticks per NORMAL round, 40 over two rounds)
  while the match track volume is lowered to 0.35x so the beat leads and
  is not drowned out; the menu track now also plays during the demo (was
  silent) and keeps playing on return to attract; the beat grid still
  follows difficulty BPM + twist (verified by the rev19 regression re-run
  41/42 — the one miss is the old synth-kick check, obsolete now the
  music is a recorded track); FOXY line 28 still plays on the end screen;
  with the server down the game still loads from the cache and the tracks
  play offline (no audio fetches); the live file is md5-verified. rev24
  (20 transcribed chiptune patterns + per-round deck + SONG picker, 7
  December 2026): 33/33 checks ALL PASS, 0 page errors — the rev23
  recorded tracks and the tick+kick beat are gone (zero ROT_TRACKS /
  BEAT_TICK / beatBuf / beatGain / matchTrack refs), 20 music functions
  with MFN 20 and SGL 21 (AUTO + 20 names after the source tracks), the
  menu track is kept and plays on attract and during the demo, the chiptune
  schedules oscillators in the beat phase and a different pattern plays
  each round (verified sn 14, 7, 10 — RETRO HEART, SELECT FIRE, RETRO
  DREAM — no repeat in a match), the SONG button cycles sg 0→1→2→3 with
  matching names and persists to localStorage, FOXY line 28 still plays
  on the end screen, no audio fetches (fully offline); the rev19
  regression re-run is 42/42 — the old synth-kick check passes again now
  the chiptune kick is back; the live file is md5-verified. rev25
  (2-player end-screen FOXY line fix, 7 December 2026): 41/41 checks ALL PASS,
  0 page errors — a 2-player win plays line 12 exactly on the end screen
  (never line 28), pressing REMATCH plays line 28 at round 1 of the new
  match instead of the 'open' line, a 2-player loss plays rematch line 26
  or 27 on the end screen without consuming the rematch cycle, vs CPU
  keeps the win rotation [12,25] and the end-screen rematch cycle
  [28,26,27] (including line 28 on a CPU loss), a CPU rematch plays the
  normal 'open' line at round 1 with no line 28, and a fresh match after
  a 2-player end without REMATCH plays the 'open' line (no flag leak);
  the rev19 regression re-run is 42/42; the live file is md5-verified.
  rev26 (2-player end-screen headline fix + bouncy match music, 7 December
  2026): 57/57 checks ALL PASS, 0 page errors — a 2-player win shows
  'You're the winner!' as the end-screen headline (never 'GAME OVER') with
  FOXY line 12, a 2-player loss shows 'GAME OVER' with FOXY line 26/27, vs
  CPU keeps 'You're the winner!' + FOXY 12/25 on a win and 'GAME OVER' +
  FOXY 28 on a loss; EASY/NORMAL roll all 5 bee patterns with no repeat
  and reshuffle after 5, HARD + sudden death play the original music1
  every round, SONG picks override difficulty, the menu track still plays
  on attract; the rev19 regression re-run is 42/42; the live file is
  md5-verified.
  rev27 (4 new chiptunes + theme-matched music + trumpet lead, 7 December
  2026): 65/65 checks ALL PASS, 0 page errors — MFN is 10 patterns
  [bee1..bee5,drive,groove,hero,night,music] with music1 last, SGL is
  AUTO + 5 bee + DRIVE/GROOVE/HERO/NIGHT + Original (11 entries), the
  4 new arrays and functions are exact, THEME_SONG maps all 25 themes to
  a vibe group (bright/bouncy/energetic/groovy/heroic/dark) with valid
  MFN indices, EASY/NORMAL roll only the current theme's group (deck
  reshuffles when the theme changes), HARD + sudden death still play
  music1 every round, SONG picks override difficulty, the lead gain is
  .12 in all 10 music functions (same square-wave music1 lead sound,
  no .07 left, bass unchanged), the offline render confirms the lead is
  clearly audible but balanced (lead/rhythm RMS 0.24, up from 0.145 at
  .07), the removed rival-game name is gone from the game and the docs; the rev19
  regression re-run is 42/42; the live file is md5-verified.
- **Tie-break (v8.9.9):** a round tied on hype and PERFECTs is a DRAW — no
  point is awarded and the round is replayed (verified headless by forcing
  the tie mid-beat; the match then finished normally 3-0, 0 page errors).
- **Leaderboard (v8.9.9):** seeded arcade defaults are tagged DEMO on the
  end screen (Top 5) and in board mode (`?board=1`, Top 10); a real
  player's row is never tagged — if a real player matches a seed name, the
  tag disappears as soon as their results change the row.
- **QR coach card:** the end screen shows a QR linking to `card.html` with
  the match stats (winner card for every winner, champion card + crown +
  streak for KOTH only).
- **Timing:** notes are scheduled on `AudioContext.currentTime` and hits are
  judged with `performance.now()`; a 4-tap calibration in Settings measures
  audio latency.
- **Logic tests:** [`TESTING.md`](TESTING.md) documents 41 automated tests
  against the real game (RPS, timing windows, hype, sudden death, KOTH,
  first-to-3) — all passing, run in a real browser. Design decisions:
  [`docs/DESIGN_DECISIONS.md`](docs/DESIGN_DECISIONS.md).
- **Real-phone playtest (v8.9.9):** solo, vs CPU NORMAL, recorded 3 Dec 2026
  on Infinix Hot 20i — lost 2-3, full match menu to game over, no cuts.
  Video: https://youtu.be/Eiw78zOkWJE — record:
  [`docs/playtest/PLAYTEST.md`](docs/playtest/PLAYTEST.md).

## Fonts

Press Start 2P (the pixel font, embedded as base64 woff2 in `index.html`
and used by the coach card too), under the SIL Open Font License 1.1 —
see the note in `index.html`. (Patrick Hand and Archivo Black were used
in earlier versions and are gone from v9.3.0.)

## License

MIT — see `LICENSE`.
