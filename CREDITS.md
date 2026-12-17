# CREDITS — HYPE CALL

Everything in HYPE CALL is either made by us or openly licensed. Two
third-party assets are shipped in the game: one recorded audio track,
"Chip Tune Beat" (CC0), and the Press Start 2P font (SIL Open Font
License 1.1). No other third-party asset is shipped.

## Third-party assets (2)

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

## Made by us (no third-party source)

- **Match music:** all 25 chiptune songs are synthesized live by code
  in `index.html` (WebAudio oscillators, no audio files): 5 EASY songs,
  5 NORMAL songs, 5 HARD beatbox songs (Rampage, Dreadnought, Champion,
  Swagger, Stalker), 9 esports songs, and the ORIGINAL track kept for
  sudden death. Earlier patterns (Practice Room, Warmup Rush, Lobby Loop,
  Clutch Time, After Party, Drive, Groove, Hero, Night) were part of the
  pre-rev90 set. No recorded track is used in matches; the menu track
  above (CC0) is the only recorded audio in the game.
- **FOXY mascot:** sprite drawn in-house (WebP, 386×480, embedded in
  `index.html`). FOXY's voice lines (28 lines, 3 pitch variants each) are
  generated voice clips, embedded as base64 blobs — no third-party
  recording.
- **Situation cards (56), arena themes (26), crowd, sound effects:**
  all written / drawn / synthesized for this game.
- **Coach card (`card.html`) and QR code:** generated in code from the
  match result; no external service.

## Removed assets (no longer in the game)

- The per-difficulty recorded tracks added in rev22 and the five rotating
  recorded tracks added in rev23 were deleted in rev24 / rev26 when match
  music moved to synthesized chiptunes. They are not shipped and need no
  credit. The only recorded audio left in the game is the menu track
  above.
