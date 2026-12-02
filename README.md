# HYPE CALL

**Two coaches. One beat. First to three rounds.**

HYPE CALL is a 2-player esports beat duel built for the event floor: two coaches
face off in short rounds of tactical calls and rhythm taps. A full match lasts
60–100 seconds, resets cleanly between players, and keeps a local leaderboard
for the booth.

Built for **Cloud9 x JetBrains: Sky's The Limit Hackathon 2026 — Category 3,
Event Mini Game**.

Play it here: https://ilhambuilds.github.io/hype-call/

Current version: **v8.9.6**.

## How to play

Each round has two phases:

1. **CALL phase (5 seconds).** A situation card appears with a scout report.
   Each coach picks one call:
   - **RUSH** beats **FAKE**
   - **FAKE** beats **HOLD**
   - **HOLD** beats **RUSH**
   - Winning the call gives **+200 hype** and a **30% wider timing window**
     for the beat phase.
2. **BEAT phase (10 seconds).** Notes travel down each coach's lane on a
   120 BPM synth track. Tap the beat button exactly on the line:
   - **Perfect (±45 ms): 100 hype** (60 ms with the call edge)
   - **Good (±90 ms): 50 hype** (120 ms with the call edge)
   - **Miss:** breaks your combo. Combos multiply hype (x1 / x2 / x3).

The hype meter decides the round. **First to win 3 rounds becomes Coach of
the Booth.** At 2-2 the final round is **SUDDEN DEATH** — a faster beat,
winner takes the match.

Before the match, enter 3-letter arcade initials at the name screen — the
top 10 coaches are saved on the local leaderboard, with per-round accuracy,
best combo and peak hype shown on the end screen.
The leaderboard ships with arcade high-score defaults to keep the booth board lively.

## Features

- **10 synth tracks** (120 BPM, WebAudio, no audio files), rotating each round
  and selectable in the pause menu.
- **AI coach** with three difficulty levels — EASY (~50%), NORMAL (~70%),
  HARD (~90%) — and it adapts: it learns your favourite call and shifts
  its timing to your weak side. Playing alone? If Player 2 does not join
  within 10 seconds at the name screen, an AI coach jumps in automatically.
- **Two humans, one phone:** both coaches play on the same screen, each
  with their own lane and beat button.
- **FOXY, the coach mascot**, with pixel trophies and medals on the end
  screen, and a pixel-art crowd that reacts to the match.
- **Golden notes** (up to 2 per round) worth double hype, **instant
  rematch**, **career stats** (matches, wins, best combo, best accuracy,
  total Perfects), and a **theme shuffle every round**.
- **Crowd mic**: shout to fill the hype meter faster and make the pixel
  crowd bounce. **Chiptune commentator**: arcade beeps call the match
  (round wins, comebacks, sudden death).
- **King of the Hill**: the winner stays as champion, the loser is replaced
  by the next challenger in the queue — built for the event floor.
- **Hype Burst**: max out the hype meter and the screen erupts — particle
  burst, jumping crowd, flashing banner. Notes glow, hits spark.
- **51 situation cards**, **24 arena themes** including the official
  Cloud9 theme (the default theme, and the one the booth cycles back to
  between visitors).
- **Adaptive performance**: the game watches its own frame rate and drops
  to a light mode on weak devices, so the beat stays on time even on a
  low-end phone.
- **v8.9.1**: LOW automatically lightens audio on weak devices to prevent crackling.
- **v8.9.2**: Bee-Swarm-style hit pop (`bpop`, fired on every hit) removed — it stacked during combos and crackled on weak phones; hit feedback stays via the hit tone, `sfx(4)` and the PERFECT/GOOD pops.
- **v8.9.3**: FOXY maskot resmi sebagai cutout transparan (sumber frame video trailer; webp resmi menyusul), bisa disentuh + bubble acak, animasi idle/cheer/sad; tetap satu file HTML offline.
- **v8.9.4**: Cutout FOXY dari frame video trailer (v8.9.3, cutout yang sama dengan preview yang disukai ilham); tiga kalimat suara pb1_cartoon_08 (badut, hangat, playful) di awal match, menang ronde, dan akhir match dengan lip-sync keyframe JSON precomputed + bubble, tidak pernah saat beat. Animasi 12 fps mencakup pop-in overshoot, napas idle, bounce beat, miring pada emphasis, dan pendekatan follow-through lewat rotasi sprite; follow-through lengan/megafon terpisah dilewati karena cutout datar, dan kedip dilewati karena mata referensi sudah berupa busur tertutup ^^. Doodle tema tetap tampil di LOW sebagai snapshot statis yang di-cache per tema.
- **v8.9.6**: Dubbing tiap kalimat dibuat 3 varian pitch (normal, +1 semitone, -1 semitone, rubberband tanpa ubah tempo; dipilih acak, tidak berulang dua kali berturut-turut). Doodle splash kini tetap tampil walau sistem mengaktifkan prefers-reduced-motion (sebelumnya disembunyikan aturan display:none — itu penyebab doodle tidak muncul di PC warnet). Mulut FOXY dipisah jalurnya — mulut di semua momen bicara/idle kembali ke perilaku v8.9.4 (cover bulu + senyum tipis saat tertutup; mulut v8.9.5 yang 'closed = tidak digambar' bikin mulut tawa sprite selalu terbuka saat FOXY bicara di opening); mulut pixel-art v8.9.5 hanya dipakai di layar akhir match. Dubbing game kembali ke tiga kalimat asli v8.9.4 ('First to three rounds. Beat me if you can.' / 'The crowd is on fire. Your move, coach.' / 'Play it now — if you dare.', suara + lip-sync keyframes asli); Set A hanya untuk trailer.
- **v8.9.5**: Tiga kalimat FOXY diganti ke Set A (pb1_cartoon_08, speed 105, satu sesi) — opening di awal round 1, host di akhir ronde, closing di akhir match; mulut akhir match digambar ulang sebagai pixel-art (tanpa elips hitam tempelan; closed = piksel sprite asli); timer entry inisial 10→15 dtk; doodle permanen di splash pembuka; kartu coach QR di layar akhir (basic untuk semua pemenang, champion + mahkota + streak hanya KOTH; LEGENDARY untuk champion HARD) + halaman card.html.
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
  bugfixes (Cloud9 logo no longer covers titles, leaderboard ships
  with arcade high-score defaults, calibration optional, How-to as
  3 icons). Run under the
  hackathon's JetBrains AI Ultimate licence, redeemed 1 December 2026.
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

## Fonts

Patrick Hand and Archivo Black (splash wordmark, embedded as "HCSArchive"),
both under the SIL Open Font License 1.1 — see the note in `index.html`.

## License

MIT — see `LICENSE`.
