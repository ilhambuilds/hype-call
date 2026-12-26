# CREDITS — HYPE CALL

Everything in HYPE CALL is either made by us or openly licensed, with
one open question flagged below. Third-party items shipped in the game:
the recorded menu track "Chip Tune Beat" (CC0), the Press Start 2P font
(SIL Open Font License 1.1), and the qrcode-generator library (MIT).
Two short recorded win/lose sound effects are also embedded; their
source and licence are not yet confirmed (see below).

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

### Win / lose sound effects — source not yet confirmed
- `index.html` embeds two short recorded MP3s: `WIN_SFX` (about
  3.0 seconds) and `LOSE_SFX` (about 1.8 seconds).
- Code check on 26 December 2026: both are mono 44.1 kHz MP3s at
  128 kbps with no title, artist, album or licence metadata; the only
  embedded tag is the Lavf encoder string. Their origin and licence
  have **not** been confirmed yet. This is an open risk: Ilham needs
  to confirm where they came from and that we may ship them, or they
  should be replaced with synthesized sounds. Until then this file
  does not claim they are ours or openly licensed.

## Made by us (no third-party source)

- **Match music:** all 25 chiptune songs are synthesized live by code
  in `index.html` (WebAudio oscillators, no audio files):
  - EASY (8): Cloud Hopper, Lemonade Stand, Puddle Jump, Paper Plane,
    Gummy Parade, Moonlight Arcade, Biscuit Boogie, Sleepy Comet
  - NORMAL (8): Crowd Surf, Neon Handshake, Rooftop Race, Quarter
    Queen, Sticker Bomb, Double Dare, Pixel Highway, Victory Club
  - HARD (8): Red Alert Rally, Boss Elevator, Hyperdrive Cola, Knife
    Edge Disco, Glitch Cavalry, Thunder Thumb, Overclock Samba, Last
    Quarter
  - Sudden death (1): One More Coin
  No recorded track is used as match music.
- **FOXY mascot:** sprite drawn in-house (WebP, 386×480, embedded in
  `index.html`). FOXY's voice lines (28 lines, 3 pitch variants each) are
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
  credit. Recorded audio left in the game: the CC0 menu track above,
  plus the two win/lose effects whose source is still unconfirmed.
