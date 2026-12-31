# CREDITS — HYPE CALL

Everything in HYPE CALL is either made for this game, much of it with AI tools under Ilham's direction, or openly licensed. Third-party items shipped in the game:
the recorded menu track "Chip Tune Beat" (CC0), the Press Start 2P font
(SIL Open Font License 1.1), and the qrcode-generator library (MIT).
The two short win/lose sound effects are our own synthesized sounds,
embedded as MP3s (see "Made for this game").

## Third-party assets

### Menu / attract music — "Chip Tune Beat"
- **Title:** Chip Tune Beat
- **Creator:** not individually credited — published by Lots of Sounds
  (the sound page lists no separate author)
- **URL:** https://www.lotsofsounds.com/sounds/chip-tune-beat-fs-722430
- **License:** CC0 1.0 Universal (public domain) — free for commercial
  use, no attribution required. We credit it here anyway.
- **Details:** 1:55, ~117 BPM, MP3. Added to the catalogue 27 April 2026.
- **How it is used:** the menu / attract-screen music (rev21). It is
  embedded in `index.html` as a base64 data URI, mono 32 kbps (re-encoded
  in rev28 from the original mono 64 kbps; the original file is kept in
  `assets/audio/menu-track-original.mp3`, and `tools/embed-menu-track.mjs`
  reproduces the re-encode + embed step). It plays only on the
  attract / how-to screens after the first tap unlocks audio, loops, and
  stops when a match starts.

### Font — Press Start 2P
- **Creator:** CodeMan38
- **License:** SIL Open Font License 1.1
- **How it is used:** the pixel font of the game and the coach card,
  embedded as base64 woff2 in `index.html` (and used by `card.html`).

### QR library — qrcode-generator
- **Name / version:** qrcode-generator v1.4.4
- **Creator:** Kazuhiko Arase
- **License:** MIT License
- **How it is used:** embedded in `index.html` (comment in the file:
  `qrcode-generator v1.4.4 | (c) Kazuhiko Arase | MIT License | embedded
  for offline QR`) so the coach-card QR works offline. Minified with
  Terser via jsDelivr, as noted in the embedded comment.

## Made for this game, with AI tools (no third-party asset files)

- **Match music:** all 25 chiptune songs are synthesized live by code
  in `index.html` (WebAudio oscillators, no audio files):
  - Each theme has its own song: Neon Handshake, Sunset Samba, Bubble Jump
    (Ocean and Coral), Cloud Hopper, Forest Boogie, Moonlight Arcade, Magma
    Drive, Snow Globe, Gummy Parade (Candy and Comic), Vine Swing, Sand
    Serpent, Coin Rush, Petal Steps, Haunted Hallway, Lemonade Waves, Sleepy
    Comet, Mirror Floor, Eruption, Noir Chase, Acid Drip, Rose Queen, Steel
    Works
  - Every match opens with Personal Best, then rotates
  - Cloud9 themes use: Personal Best, Victory Club, Coin Rush, Neon Handshake
  - Deciding round: One More Coin
  No recorded track is used as match music.
- **Theme ambience and game sounds:** the 26 backgrounds and the hit, crowd and result sounds are synthesized in code too.
- **Win / lose sound effects:** `WIN_SFX` (3.0 s) and `LOSE_SFX` (1.8 s)
  are original synthesized sounds, made on 4 December 2026 by Ilham's AI
  agent (now named Joyyi) with Python and numpy, then encoded to MP3 with
  ffmpeg. No outside recording was used. The working notes list every note
  and time: [win](docs/audio/win-sfx-new-NOTES.md) and
  [lose, variant v4](docs/audio/lose-sfx-v3v4v5v6-NOTES.md). The notes were
  written while the sounds were still previews. The original scripts were
  temporary files and no longer exist. On 27 December 2026 the audio inside
  `index.html` was measured against the notes: all 14 lead and 4 bass
  notes of the win sound and all 6 notes of the lose sound match in pitch
  and time.
- **FOXY mascot:** AI-made artwork, created by Ilham's AI agent Joyyi under his direction (WebP, 386×480, embedded in
  `index.html`). A second sheet with 20 frames (dance, watch, laugh, spin,
  trophy) was added on 28 December 2026. It was made by Ilham's AI agent from
  the existing FOXY under his direction, then cleaned and aligned. The four-frame run on the loading screen
  was made the same way on 29 December 2026. FOXY's voice lines (27 in use; 26 re-recorded on 29 December 2026) are
  generated voice clips, embedded as base64 blobs — no third-party
  recording.
- **Situation cards (56), arena themes (26), crowd, sound effects:**
  all written / drawn / synthesized for this game.
- **Coach card (`card.html`):** generated in code from the match
  result; the QR code itself is drawn by the qrcode-generator library
  credited above. No external service.

## Removed assets (no longer in the game)

- The per-difficulty recorded tracks added in rev22 and the five rotating
  recorded tracks added in rev23 were deleted in rev24 / rev26 when match
  music moved to synthesized chiptunes. They are not shipped and need no
  credit. The only third-party recording left in the game is the
  CC0 menu track above.

## Trademarks and disclaimer

Hype Call is an independent entry for the Cloud9 x JetBrains: Sky's The Limit Hackathon 2026. It is not an official Cloud9 or JetBrains game, and neither company endorses it.

The Cloud9 name and logo are trademarks of Cloud9.

Copyright © 2026 JetBrains s.r.o. JetBrains and the JetBrains logo are trademarks of JetBrains s.r.o. https://www.jetbrains.com

WebStorm and Junie are named only to identify the tools used.
