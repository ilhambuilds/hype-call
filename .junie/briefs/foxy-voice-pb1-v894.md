# BRIEF — HYPE CALL v8.9.4 pass 4: ganti suara FOXY atlas → pb1_cartoon_08

Repo lokal: `/home/hatch/workspace/cloud9-jetbrains/hype-call/` (HEAD lokal 56c3fb4
+ perubahan v8.9.4 BELUM commit, termasuk hasil pass 3 doodle-LOW yang baru saja
dikerjakan di `index.html` — JANGAN ganggu/ubah hasil pass 3).
Kerjakan DI `index.html` clone ini. JANGAN commit, JANGAN push. JANGAN sentuh
mekanisme talking (trigger, guard anti-beat, LOW, bubble, lip-sync keyframe,
hook `?foxsay=`), kode audio lain, doodle-LOW pass 3, cutout, leaderboard,
booth/board, sudden death, kalibrasi.

## Keputusan (ilham, 2 Des ~13:36)
Suara FOXY diganti: atlas DIBUANG, suara baru `avocado_v2:pb1_cartoon_08`
(badut, hangat, playful, ritme loncat-loncat). Sampel pilihan ilham:
`/home/hatch/workspace/cloud9-jetbrains/demo-video/foxy/foxy-voice-opt1.mp3`.
Kalimat SAMA PERSIS (disetujui 1 Des, jangan diubah):
- "First to three rounds. Beat me if you can."
- "The crowd is on fire. Your move, coach."
- "Play it now — if you dare."
JANGAN pakai atlas lagi untuk FOXY. File pitch-up atlas
(`foxy-line*-pitchup.mp3`) SUDAH DIBUANG koordinator, jangan dicari.

## File baru (sudah disiapkan + diverifikasi koordinator, tinggal embed)
Audio (di `/home/hatch/workspace/cloud9-jetbrains/demo-video/foxy/`):
- `foxy-line1-pb1.mp3` — 2,95 dtk, 42.558 byte
- `foxy-line2-pb1.mp3` — 3,84 dtk, 49.662 byte
- `foxy-line3-pb1.mp3` — 2,59 dtk, 39.678 byte
Level sehat (mean -23 s.d. -28 dB, max ~-10 dB, tidak hening).

Lip-sync JSON (SUDAH final, pakai ambang wide 0.75 — lihat alasan di bawah):
- `foxy-line1-lipsync-pb1.json` — 35 frame, wide 12 / small 11 / o 9 / closed 3, 4 emphasis
- `foxy-line2-lipsync-pb1.json` — 45 frame, wide 27 / small 9 / o 3 / closed 6, 4 emphasis
- `foxy-line3-lipsync-pb1.json` — 30 frame, wide 14 / small 12 / o 4 / closed 0, 2 emphasis
Varian default ambang 0.45 tersimpan sebagai `foxy-line*-lipsync-pb1-default.json`
— JANGAN dipakai (lihat alasan).

KENAPA JSON w75 (bukan default): keyframe default suara pb1 punya wide 78-83%
dengan run wide 24 frame (2,0 detik) di kalimat 2 — mulut bakal kelihatan
kebuka terus. Ambang wide 0.75 memecahnya jadi run ≤9 frame dengan selingan
small/o. Junie TIDAK perlu generate ulang JSON; pakai file final di atas apa adanya.

## Yang diganti di index.html (hanya ini)
1. Ganti ke-3 data URI audio atlas yang ter-embed dengan mp3 pb1 di atas
   (byte-identik dengan sumber, verifikasi).
2. Ganti isi FOX_LIPS dengan JSON pb1 di atas (frames/keys/emphasis identik
   dengan sumber, verifikasi).
3. Update FOX_DURATIONS ke durasi baru: [2952, 3840, 2592] ms (konfirmasi dari
   file mp3; fallback timer pakai ini).
4. README: ubah baris changelog v8.9.4 — "tiga kalimat atlas" →
   "tiga kalimat suara pb1_cartoon_08 (badut, hangat, playful)".
   Jangan bump versi (tetap v8.9.4).

## Self-check sebelum selesai
- `node --check` pada JS inline; tidak ada placeholder.
- 3 mp3 pb1 byte-identik dengan file sumber (bandingkan md5 data URI yang
  ter-embed dengan md5 file sumber).
- FOX_LIPS identik dengan JSON pb1 (frames/keys/emphasis cocok dengan sumber).
- FOX_DURATIONS = [2952, 3840, 2592].
- Tidak ada audio atlas tersisa ter-embed untuk FOXY.
- Headless `file://` dengan `?foxsay=1/2/3` memutar suara baru
  (durasi 2.95/3.84/2.59 detik), 0 PAGEERROR.
- Laporkan: ukuran file akhir (byte), md5, durasi terukur per kalimat,
  dan apa pun yang TIDAK sempat dicek. JANGAN commit, JANGAN push —
  koordinator yang verifikasi + laporkan ke Max.
