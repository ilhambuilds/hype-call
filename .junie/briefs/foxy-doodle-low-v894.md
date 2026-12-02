# BRIEF — HYPE CALL v8.9.4 pass 3: doodle tema TETAP TAMPIL di mode LOW

Repo lokal: `/home/hatch/workspace/cloud9-jetbrains/hype-call/` (HEAD lokal 56c3fb4
+ perubahan v8.9.4 BELUM commit: talking + cutout webp resmi + animasi keyframe).
Kerjakan DI `index.html` clone ini. JANGAN commit, JANGAN push. JANGAN sentuh
kode audio, talking, cutout, leaderboard, booth/board, sudden death, kalibrasi.

## Masalah (dari ilham, HP-nya lag → LOW nyala)
Di `bg(bp)` (baris ~492): `if(!LOW)dscene(k.d,n,bp,pu,fy);else if(k.d==17)sceneLogo(fy);`
→ di mode LOW, layer doodle per tema HILANG TOTAL (roket, palem, ikan, piramid,
fuji+torii, dll), game kelihatan sepi. Yang hilang HANYA `dscene`; efek tema di
`bg()` (bintang/matahari/ombak) tetap jalan di LOW, jangan diutak-atik.

## Perbaikan (yang diminta ilham)
Di mode LOW, gambar doodle sebagai STATIS yang di-cache: render `dscene` SEKALI
ke offscreen canvas saat tema/ronde berganti, lalu `drawImage` tiap frame.
Jangan animasi per-frame supaya HP lemah tidak makin lag.

Fakta kode (cek sendiri sebelum mengubah):
- `dscene(d,n,bp,pu,fy)` (baris ~380): membangun Path2D doodle per tema `d`
  (0–23, animasi pakai `n`/`ts`), lalu `bk(e,c,...)` / `bk(E2,Y,...)` — `bk()`
  menggambar Path2D ke konteks global `g`. Tema 18,19,20,22 sudah `stat` dan
  Path2D-nya di-cache di `sceneCache` (key d/W/H).
- `bg(bp)` (baris ~472): `k=TH[th]`, `fy=H*.5`, cache gradient di `bgCache`
  (key W/H/th). Tema berotasi tiap ronde di mode non-booth (`th` berubah) —
  cache snapshot HARUS ikut key tema.
- `LOW` dihitung di `frame()` dari waktu frame rata-rata (naik kalau >33ms,
  turun kalau <17ms). Tidak ada hook `?low=` saat ini.

Cara snapshot (pilih yang paling bersih, jangan hack):
- `dscene`/`bk` perlu bisa menggambar ke konteks offscreen, bukan hanya `g`
  global (parameter konteks, atau simpan/restore `g` sementara kalau `g`
  memang bisa diganti — cek dulu apakah `g` `let` atau `const`).
- Offscreen canvas transparan ukuran W×H (atau region scene saja); snapshot
  pakai `n` BEKU (pose diam, itu yang diminta); blit `drawImage` di posisi
  yang sama seperti `dscene` di `bg()`.
- Invalidasi cache kalau: tema (`th`/`k.d`) berubah, W/H berubah. (fy = H*.5
  jadi ikut H.) Jangan rebuild tiap frame — itu mengalahkan tujuannya.
- Di LOW, tema 17 tetap `sceneLogo` seperti sekarang; tema stat (18,19,20,22)
  boleh tetap pakai jalur `sceneCache` kalau itu lebih murah daripada snapshot
  — yang penting hasil akhirnya doodle kelihatan + murah.
- Penghematan LOW lainnya TETAP: audio-ringan, partikel dikurangi, scanlines
  mati, fire canvas mati, vignette `bgCache.vg` tetap di-skip di LOW.
  JANGAN nyalakan kembali hal-hal itu.

## Hook debug (buat verifikasi, pola sama seperti ?fox= / ?foxsay=)
- Tambah `?low=1` (paksa LOW=1) dan `?low=0` (paksa LOW=0); loop `frame()`
  harus menghormati override ini (lewati auto-deteksi saat dipaksa).

## README
- Perpanjang baris changelog v8.9.4: doodle tema tetap tampil di LOW sebagai
  snapshot statis (cache per tema). Jangan bump versi (tetap v8.9.4).

## Self-check sebelum selesai
- `node --check` pada JS inline; tidak ada placeholder; `bpop` tetap tidak
  dipanggil; talking/cutout tidak berubah (md5 audio/webp URI sama).
- Headless `file://` dengan `?low=1`: LOW tetap 1 sepanjang match, doodle
  kelihatan di screenshot attract + beat, 0 PAGEERROR.
- Headless normal (tanpa `?low=`): LOW tetap 0 di mesin cepat, `dscene`
  animasi seperti sebelumnya (screenshot banding sebelum/sesudah tidak perlu
  pixel-identik, cukup doodle bergerak).
- Ukur FPS dengan LOW dipaksa: catat rata-rata ms/frame selama match penuh
  (pakai counter frame internal game `fa/fc` atau ukur rAF sendiri) — harus
  TIDAK lebih buruk dari LOW tanpa doodle secara bermakna; kalau snapshot
  malah bikin FPS anjlok, LAPORKAN angkanya dan jangan dipaksa.
- ALTERNATIF (hanya kalau snapshot ternyata terlalu rumit): paksa `dscene`
  nyala di LOW dan ukur FPS — kalau FPS anjlok, laporkan angkanya dan JANGAN
  dipaksa (kembalikan seperti semula + laporkan).
- Laporkan: ukuran file akhir (byte), md5, FPS terukur (LOW paksa + normal),
  dan apa pun yang TIDAK sempat dicek. JANGAN commit, JANGAN push —
  koordinator yang verifikasi + laporkan ke Max.
