# Lose SFX v3–v6 — HYPE CALL (preview, 4 varian)

Dibuat 4 Des 2026. Status: **PREVIEW SAJA — belum di-embed ke game, tidak ada
file game yang diubah.** Ilham menolak v1 ("kureng", terlalu datar/lembut) dan
v2 ("masih kurang", staccato bouncy + slide womp) — jadi dibuat 4 karakter
berbeda supaya dia bisa MEMILIH. v1 (`lose-sfx-new-preview.mp3`) dan v2
(`lose-sfx-new-preview-v2.mp3`) TIDAK ditimpa, tetap ada sebagai pembanding.

Semua varian ORIGINAL (bukan jingle terkenal), disintesis penuh pakai
python + numpy, tanpa rekaman dari internet — bebas copyright. Format sama
seperti win SFX yang disetujui: mp3 128 kbps, 44,1 kHz, mono.

## Ringkasan file

| Varian | File | Durasi | Ukuran | Karakter (satu kalimat) |
|---|---|---|---|---|
| v3 | `lose-sfx-new-preview-v3.mp3` | 2,26 dtk | 37.242 byte | Trombone sedih klasik "wah wah wah wahhh" yang jenaka — paling teatrikal. |
| v4 | `lose-sfx-new-preview-v4.mp3` | 1,80 dtk | 29.719 byte | Game over arcade klasik: blip cepat turun + nada akhir jatuh + thud — paling singkat dan punchy. |
| v5 | `lose-sfx-new-preview-v5.mp3` | 2,00 dtk | 33.062 byte | Peluit geser (slide whistle) meluncur turun — paling konyol/kartun. |
| v6 | `lose-sfx-new-preview-v6.mp3` | 1,88 dtk | 30.973 byte | Turun minor yang muram, ditutup "boing" lucu yang memantul — paling absurd. |

## v3 — sad-trombone komedi

Trombone = sawtooth aditif (12 harmonik 1/k) dengan envelope "wah" per nada
(attack 50 ms + dip tengah). Bass triangle lembut mengikuti akar.

| Waktu | Nada | Freq | Keterangan |
|---|---|---|---|
| 0,00–0,34 | Bb3 | 233,08 Hz | "wah" 1 |
| 0,36–0,70 | A3 | 220,00 Hz | "wah" 2 |
| 0,72–1,06 | Ab3 | 207,65 Hz | "wah" 3 |
| 1,08–1,44 | G3 | 196,00 Hz | "wah" 4 |
| 1,46–2,26 | G3 → C3 | 196 → 130,81 Hz | slide turun panjang, vibrato 5,5 Hz ±6 Hz |

Bass triangle: Bb2 → A2 → Ab2 → G2 (menahan di bawah slide). Mix: lead 0,38 /
bass 0,12–0,14, dinormalisasi ke peak 0,89.

## v4 — arcade pendek

Lead square wave (9 harmonik ganjil), blip staccato 0,13 dtk + jeda 0,01 dtk:

| Waktu | Nada | Freq |
|---|---|---|
| 0,00–0,13 | G5 | 784,00 Hz |
| 0,14–0,27 | E5 | 659,25 Hz |
| 0,28–0,41 | C5 | 523,25 Hz |
| 0,42–0,55 | A4 | 440,00 Hz |
| 0,56–0,69 | F4 | 349,23 Hz |
| 0,70–0,83 | D4 | 293,66 Hz |
| 0,85–1,70 | D4 → A2 | 293,66 → 110 Hz, slide square jatuh |
| 0,85–1,35 | thud sine 55 Hz (decay 0,12 dtk) | bareng awal slide jatuh |

Ekor senyap 0,10 dtk, total 1,80 dtk — sengaja paling pendek, gaya game over
arcade klasik. Mix: lead 0,38–0,40 / thud 0,30, peak 0,89.

## v5 — slide-whistle turun

Peluit = sine murni + harmonik ke-2 tipis (0,06), glide eksponensial
1250 → 380 Hz selama 1,45 dtk dengan goyangan jenaka ±28 Hz @ 3 Hz,
lalu tahan 380 → 340 Hz 0,35 dtk (vibrato 6 Hz ±10 Hz) + ekor 0,20 dtk.
Total 2,00 dtk. Tanpa bass — peluitnya sendiri yang jadi karakter.
Mix: amp 0,40–0,42, peak 0,89.

## v6 — descending minor + "boing"

Lead square wave, 4 nada minor staccato 0,20 dtk (jeda 0,02 dtk):

| Waktu | Nada | Freq |
|---|---|---|
| 0,00–0,20 | A4 | 440,00 Hz |
| 0,22–0,42 | F4 | 349,23 Hz |
| 0,44–0,64 | D4 | 293,66 Hz |
| 0,66–0,86 | B3 | 246,94 Hz |

Lalu "boing" 0,90 dtk (0,90–1,80): sine + harmonik ke-2, pitch mengikuti
osilasi teredam `f = 130 + 300·e^(−5t)·cos(2π·5t) + 40·e^(−3t)` — jatuh,
memantul naik-turun, meredam ke ~130 Hz — dengan amplitudo decay e^(−2,2t).
Ekor 0,10 dtk, total 1,88 dtk. Mix: lead 0,38 / boing 0,45, peak 0,89.

## Cara render

Sintesis penuh dengan python + numpy, tanpa rekaman dari internet (bebas lisensi).
Skrip: `/tmp/lose_sfx_v3456.py` (lead: square/saw aditif atau sine glide;
bass: triangle aditif; glide eksponensial + vibrato via phase accumulation;
envelope attack + release per segmen). Output WAV 16-bit mono 44,1 kHz →

```
python3 /tmp/lose_sfx_v3456.py
for v in 3 4 5 6; do ffmpeg -y -i /tmp/lose-sfx-v$v.wav -codec:a libmp3lame -b:a 128k -ar 44100 -ac 1 lose-sfx-new-preview-v$v.mp3; done
```

## Verifikasi

- `ffmpeg -i file -f null -` → keempat file decode bersih, tanpa error.
- `ffprobe`: semua mp3 128 kbps, 44,1 kHz, mono; durasi terukur v3 2,260 dtk,
  v4 1,800 dtk, v5 2,000 dtk, v6 1,880 dtk. Peak hasil decode 0,845–0,846
  (normalisasi target 0,89 di WAV, sedikit turun karena encode mp3).
- FFT spot check per jendela nada (decode mp3 → FFT, jendela Hann, abaikan <50 Hz):

**v3:** Bb3 233 Hz (233,08), A3 221 Hz (220), Ab3 208 Hz (207,65), G3 196 Hz
(196) — semua tepat. Slide: 180 Hz di awal jendela → 141 Hz di akhir
(196 → 130,81) — glide bekerja, nilai tengah jendela memang di antara
ujung-ujungnya.

**v4:** G5 780 Hz (784), E5 660 Hz (659,25), C5 520 Hz (523,25), A4 440 Hz,
F4 350 Hz (349,23), D4 290 Hz (293,66) — semua tepat (±4 Hz). Slide jatuh:
253 Hz di awal → 130 Hz di akhir (293,66 → 110) — glide bekerja.

**v5:** 1035 Hz (jendela awal, glide sudah turun dari 1250) → 710 Hz di tengah
(~700) → 420 Hz di akhir glide (~400) → 360 Hz di tahan akhir (380 → 340).
Tren turun mulus terkonfirmasi; nilai jendela adalah rata-rata glide di
jendela itu, bukan nada diam — sesuai desain peluit geser.

**v6:** A4 438 Hz (440), F4 350 Hz (349,23), D4 294 Hz (293,66), B3 250 Hz
(246,94) — semua tepat. Boing BUKAN nada tunggal: cek jendela sempit
menunjukkan pitch memantul 240 → 60 → 250 → 87 → 147 → 145 → 135 Hz —
osilasi teredam sesuai rumus, meredam ke ~130 Hz. (Jendela lebar 0,13 dtk
semula menunjukkan peak 54 Hz — itu smearing FFT dari sweep pitch yang
cepat, bukan nada yang salah.)

- Koreksi saat pengerjaan: `note_seq` awal memotong 1 sampel di ujung track
  (pembulatan `int(SR*dur)`) sehingga segmen terakhir gagal di-mix —
  diperbaiki dengan `ceil + 1` sebelum render final.

## Pasangan & catatan

- Winner: `win-sfx-new-preview.mp3` (chiptune C mayor naik, 3,0 dtk, disetujui
  ilham) — gaya sama (lead aditif + bass triangle), nuansa berlawanan:
  winner naik, lose turun.
- v1 dan v2 tetap ada sebagai pembanding; v3–v6 ini HANYA preview.
- Kalau nanti di-embed (setelah ilham memilih): pasangkan dengan momen kalah
  (solo vs CPU kalah / 2P yang kalah), volume di bawah suara FOXY, hormati mute.
  Perhatian: v3 punya slide akhir 0,80 dtk — jangan dipotong sebelum selesai,
  punchline-nya di situ; v4 paling aman kalau momen kalah harus cepat.
