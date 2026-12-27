# Win SFX BARU — HYPE CALL (preview)

File: `win-sfx-new-preview.mp3` — 3,000 detik, 48.945 byte, mp3 128 kbps 44,1 kHz mono.
Dibuat 4 Des 2026 atas permintaan ilham (sound winner baru, ganti yang lama).
HANYA PREVIEW — belum di-embed ke game.

## Melodi (ORIGINAL, bukan jingle terkenal)

C mayor, tempo per nada 0,15 detik. Lead = square wave aditif
(harmonik ganjil 1/3/5/7), bass = triangle, sparkle akhir = sine.

Lead:
- 0,00–0,15 C5 · 0,15–0,30 E5 · 0,30–0,45 G5 · 0,45–0,75 C6 (tahan)
- 0,75–0,90 E6 · 0,90–1,05 D6 · 1,05–1,35 C6 (tahan)
- 1,35–1,50 G5 · 1,50–1,65 A5 · 1,65–1,80 B5
- 1,80–2,40 C6 (tahan, vibrato 6 Hz ±0,6%)

Bass (triangle): C3 0,00–0,75 · F3 0,75–1,35 · G3 1,35–1,80 · C3 1,80–2,40

Sparkle (sine, bass berhenti di 2,40 supaya sparkle kedengaran):
- 2,40–2,55 C7 · 2,55–2,70 E7 · 2,70–2,85 G7 + ekor C6 (sine) 2,40–3,00

## Cara render

Skrip: `/tmp/win_sfx.py` (python3 + numpy; sintesis penuh, tanpa rekaman
dari internet — bebas lisensi). WAV 16-bit 44,1 kHz → mp3:

```
python3 /tmp/win_sfx.py
ffmpeg -y -i /tmp/win-sfx-new.wav -codec:a libmp3lame -b:a 128k -ar 44100 win-sfx-new-preview.mp3
```

## Verifikasi

- `ffmpeg -i file -f null -` → decode bersih, tanpa error.
- Cek spektrum (FFT per jendela nada): C5 527 Hz (harusnya 523), C6 1046 Hz
  (1047), sparkle C7 2091 Hz (2093), E7 2636 Hz (2637), G7 3137 Hz (3136).
- Koreksi saat pengerjaan: sparkle awalnya ketutup bass (amp 0,22 vs bass
  0,38) — bass dipotong di 2,40 dan sparkle dinaikkan ke 0,30, lalu
  terverifikasi dominan di jendelanya masing-masing.
