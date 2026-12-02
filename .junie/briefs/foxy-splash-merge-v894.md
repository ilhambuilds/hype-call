# BRIEF — HYPE CALL v8.9.4 pass 9: MERGE SPLASH CLAUDE (ilham setuju "oke banget")

Repo lokal: `/home/hatch/workspace/cloud9-jetbrains/hype-call/` (HEAD lokal
52c8603; kerja DI working tree ini). Kerjakan DI `index.html` clone ini.
JANGAN commit, JANGAN push. JANGAN fresh clone (memicu security notice).
JANGAN push dulu — push DITAHAN sampai Max verifikasi. Nanti SATU push
saja sebagai v8.9.4 (splash + talking + rig + doodle); JANGAN merge ke
live v8.9.3 secara terpisah.

## KONTEKS — baca dulu

- Brief rig: `.junie/briefs/foxy-puppet-rig-v894b.md` + log
  `.junie/junie-puppet-rig-v894b.log` (SELESAI, terverifikasi).
- Laporan preview splash Junie:
  `/home/hatch/workspace/cloud9-jetbrains/demo-video/splash-preview-report.md`
  (hanya referensi — video preview standalone SUDAH TIDAK dipakai).
- Log sesi mulut yang terbunuh restart:
  `.junie/junie-sega-splash-mouth-v894b.log` (baca seperlunya saja).

## BASE SAAT INI — RIG SUDAH SELESAI, JANGAN DIULANG

- `index.html` saat ini (396.274 byte, md5
  `607321ea7452de66d089f3f4d86a01ff`) = v8.9.4 dengan talking 3 kalimat
  pb1 + lip-sync + puppet rig geometri 386x480 + doodle LOW. Backup
  base rig ada di
  `/home/hatch/workspace/cloud9-jetbrains/demo-video/index-v894-revert-386x480-backup.html`
  (md5 `942ede8a8ec9a53f04fd8fd1a0beb494`). Working tree memang
  `M index.html` vs HEAD — itu base-nya, JANGAN `git checkout` /
  `git reset`.

## SUMBER SPLASH — IMPLEMENTASI CLAUDE (pakai ini, JANGAN tulis ulang)

- File: `/home/hatch/workspace/user/files/hype-call-v8_9_3-splash_0_lklt.html`
  — 511.269 byte, md5 `381ac60bbae3b5f60d30965a71c80b48`
  (TERVERIFIKASI koordinator; VERIFIKASI md5 + ukuran SEBELUM pakai).
- Base bersama untuk diff:
  `/home/hatch/workspace/cloud9-jetbrains/hype-call-v8.9.3-live.html`
  (209.689 byte).
- Verifikasi Max 16:44 atas file Claude: splash jalan → attract,
  0 error, skip jalan, FOXY cutout benar (md5 `c59b92f355c3`), HYPE
  0,24 detik, mulut gerak ngikutin amplitudo teriakan (ENV 10 ms), gate
  TAP TO POWER ON pakai click, `?splash=0` / `?board=1` lewati splash,
  booth tanpa gate, file live v8.9.3 TIDAK disentuh.

## CARA MERGE (wajib ikuti)

1. Diff file Claude vs v8.9.3 live. Hasil ukur koordinator: diff hanya
   **3 hunk** (`63a64,101`, `64a103,200`, `802c938`, total 142 baris)
   — sangat bedah. Identifikasi bagian splash-nya SAJA dari ketiga
   hunk itu, lalu terapkan bagian itu ke `index.html` v8.9.4.
   JANGAN salin seluruh file Claude (file itu TIDAK punya talking /
   rig / doodle-LOW v8.9.4). JANGAN tulis ulang splash dari nol.
2. Periksa tiap hunk sebelum menerapkan: hunk `802c938` adalah SATU
   baris yang DIUBAH (bukan ditambah) — pahami dulu apa yang diubah
   di baris itu (kemungkinan hook boot/attract) dan terapkan
   perubahannya dengan cara yang sama di v8.9.4 tanpa merusak
   talking/rig/doodle.
3. Fakta-fakta yang SUDAH diverifikasi koordinator (cek ulang):
   - Semua CSS/animasi splash pakai prefix `hs-` (19 identifier:
     `hs-blink`, `hs-burst`, `hs-c`, `hs-dd`, `hs-dpop`, `hs-fox`,
     `hs-fx`, `hs-gate`, `hs-gating`, `hs-h`, `hs-mouth`, `hs-on`,
     `hs-out`, `hs-pop`, `hs-sp`, `hs-stage`, `hs-wob`, `hs-word`,
     `hs-zoom`). Game punya keyframe `pop`/`wob` sendiri — pastikan
     TIDAK ADA keyframe splash tanpa prefix `hs-` yang bocor masuk
     (tabrakan nama DILARANG).
   - Gate pakai Patrick Hand (font yang sudah ada).
   - Wordmark pakai font family `HCSArchive` (nama di `@font-face`
     file Claude). VERIFIKASI font ini: decode blok `@font-face`-nya,
     cek metadata/lisensi font — tugas ini menyatakan wordmark-nya
     Archivo Black; kalau font yang ter-embed ternyata BUKAN Archivo
     Black / bukan OFL, LAPORKAN dan JANGAN diam-diam mengganti.
     File Claude punya 2 blok `@font-face` (Patrick Hand + HCSArchive);
     v8.9.4 sekarang punya 1 (Patrick Hand) — merge HANYA menambah
     blok HCSArchive.
   - FOXY WAJIB cutout preview v8.9.3 (386x480, md5
     `c59b92f355c383ca07f297b624671190`). v8.9.4 SUDAH punya cutout
     ini di `FXI.src` — pakai ulang `FXI`, JANGAN embed salinan
     kedua webp-nya. (File Claude juga hanya punya SATU embed webp
     dengan md5 yang sama — cocok.)
   - Chant WAJIB file yang sudah disetujui:
     `/home/hatch/workspace/cloud9-jetbrains/demo-video/foxy/foxy-hypecall-chant-pb1.mp3`
     (1,152 detik, 28.158 byte, md5
     `51d3dfa36c76284b69cd0882ddef9e29`). Embed base64, JANGAN
     regenerate. (File Claude juga hanya punya SATU embed mp3 dengan
     md5 yang sama — cocok.)
   - Mulut pas teriak: pakai cara Claude (ENV 10 ms — mulut ngikutin
     amplitudo teriakan; di file Claude TIDAK ADA AnalyserNode, jadi
     baca kodenya dan pahami cara kerjanya — kemungkinan envelope
     amplitudo precomputed yang digerakkan jam audio). JANGAN ganti
     dengan overlay timer 0,24/0,59 detik dari instruksi preview
     sebelumnya.
4. File preview Junie yang DIBATALKAN (JANGAN dipakai untuk merge):
   `hype-call/splash-preview.html` (versi timer-overlay),
   `hype-call/splash-mouth-preview.mp4`,
   `hype-call/splash-evidence/`. Biarkan saja file-file itu apa
   adanya (jangan hapus, jangan port dari sana) — merge HANYA dari
   file Claude + `index.html` v8.9.4.
5. Yang HARUS tetap utuh: talking 3 kalimat pb1 + `FOX_LIPS` +
   anchor mulut `foxMouth` cx `.518` / cy `.31`; rig (polys + pivots
   hasil skala 386x480 — cek `git diff` terhadap backup rig: sesudah
   merge, diff HARUS hanya berisi polys+pivots rig + bagian splash);
   doodle tema di LOW; sistem CALL/BEAT/leaderboard/KOTH.
6. Gate splash (gabungan Claude + kebutuhan v8.9.4):
   - Dari Claude: `?splash=0` / `?board=1` lewati splash; booth
     tanpa gate; TAP TO POWER ON pakai click.
   - TAMBAHAN v8.9.4 (Claude tidak punya ini — tambahkan dengan
     hati-hati, minimal, memakai logika gate Claude yang sama):
     `?foxrig=1` dan `?foxsay` JUGA harus melewati splash (langsung
     attract) supaya verifikasi rig/talking tetap jalan.
   - Mode normal + booth: splash tampil.

## VERIFIKASI GABUNGAN (wajib, laporkan apa adanya — bukan cuma klaim)

Lingkungan: mesin sedang berat — verifikasi pakai HEADED Chromium di
Xvfb :99 (`HEADLESS=0`; start `Xvfb :99 -screen 0 1280x720x24 &`,
kill pakai PID, JANGAN `pkill -f`). Pola verifikasi ada di
`/home/hatch/workspace/cloud9-jetbrains/demo-video/` (`launch.mjs`,
`driver.mjs`, `verify-v894.mjs`) dan log rig
`.junie/junie-puppet-rig-v894b.log`.

1. `node --check` pada script hasil ekstrak + `git diff --check`.
   Diff terhadap backup rig HARUS hanya berisi polys+pivots rig +
   bagian splash (tunjukkan ringkasannya).
2. Load normal: splash muncul → TAP TO POWER ON (click) → teriakan
   "HYPE CALL!" + mulut FOXY gerak (ENV) → attract normal. Screenshot:
   splash, splash mid-shout (mulut terbuka), attract setelah splash.
3. Mulut: buktikan mulut bergerak mengikuti amplitudo (cek state
   mulut vs envelope audio di beberapa titik waktu, BUKAN cuma 2
   langkah buka/tutup).
4. FOXY ngomong 3 kalimat di momen jarang (suara baru pb1) — jalankan
   `?foxsay=1/2/3` (harus langsung attract TANPA splash, lip-sync
   0 mismatch) + satu match penuh (ketiga kalimat tercatat).
5. Doodle tema kelihatan di LOW (`?low=1`).
6. Full match 3-0 tanpa error, 0 PAGEERROR (pakai `driver.mjs`
   `playMatchInPage` seperti sesi rig).
7. `?splash=0`, `?board=1`, `?booth=1` masing-masing jalan
   (splash dilewati / booth tanpa gate, game tetap jalan).
8. `?foxrig=1` match 3-0, 0 PAGEERROR (rig tetap utuh sesudah merge).
9. Simpan screenshot bukti di
   `/home/hatch/workspace/cloud9-jetbrains/demo-video/` dengan nama
   `foxy-v894-merged-*.png`.
10. Laporkan di akhir: ukuran file + md5 `index.html` akhir, daftar
    hunk splash yang diterapkan (dari diff Claude), nama font wordmark
    + hasil verifikasi OFL-nya, md5 chant + cutout hasil embed,
    hasil verifikasi tiap poin di atas (skor match, PAGEERROR,
    lip-sync), dan penilaianmu apakah merge ini muat bersih di
    v8.9.4 atau ada yang perlu diputuskan Max.
- JANGAN commit, JANGAN push. Bersihkan file sementara / harness /
  crash dump Chromium di akhir (tapi JANGAN hapus PNG bukti, dan
  JANGAN hapus file preview Junie yang dibatalkan).
