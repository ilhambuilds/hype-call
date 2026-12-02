# BRIEF — HYPE CALL v8.9.4 pass 6: PUPPET RIG FOXY, PERCOBAAN KE-2 (geometri diukur ulang)

Repo lokal: `/home/hatch/workspace/cloud9-jetbrains/hype-call/` (HEAD lokal
52c8603; kerja DI working tree ini). Kerjakan DI `index.html` clone ini.
JANGAN commit, JANGAN push. JANGAN fresh clone (memicu security notice).
JANGAN ubah sistem CALL/BEAT/leaderboard/KOTH/sudden death/kalibrasi/booth/board.

## KONTEKS — baca dulu

- Brief percobaan ke-1: `.junie/briefs/foxy-puppet-rig-v894.md` (baca penuh).
- Log percobaan ke-1: `.junie/junie-puppet-rig-v894.log` (baca bagian akhir:
  struktur rig + verifikasi match 3-0 sudah jalan di base lama).
- Prompt asli: `/home/hatch/workspace/cloud9-jetbrains/foxy-puppet-rig-prompt.md`.

## BASE SAAT INI — SUDAH BENAR, JANGAN DIULANG / JANGAN DIRUSAK

- `index.html` saat ini (396.275 byte, md5 `942ede8a8ec9a53f04fd8fd1a0beb494`)
  = base terverifikasi koordinator. Backup identik ada di
  `/home/hatch/workspace/cloud9-jetbrains/demo-video/index-v894-revert-386x480-backup.html`
  (md5 sama). Kalau kamu merusak file, kembalikan dari backup itu dulu,
  jangan mulai dari nol. Working tree memang `M index.html` vs HEAD — itu
  base-nya, JANGAN `git checkout` / `git reset`.
- Cutout FOXY yang dipakai game = frame video v8.9.3, **386x480**,
  webp 33.262 byte, md5 `c59b92f355c383ca07f297b624671190`, data URI di
  `FXI.src` di `index.html` (byte-per-byte sama). Salinan buat inspeksi:
  `/tmp/v893-webp-0.webp` (386x480, md5 sama) — INI sumber ukur yang benar.
  JANGAN pakai `demo-video/foxy/foxy-cutout-v893.webp` (28.870 byte,
  BUKAN byte-identik dengan live). JANGAN pakai `/tmp/fxi-embedded.webp`
  (itu webp resmi 412x512 yang SUDAH TIDAK dipakai).
- Talking 3 kalimat suara `avocado_v2:pb1_cartoon_08` + lip-sync keyframe
  w75 + anchor mulut `foxMouth` cx `.518` / cy `.31` SUDAH benar untuk
  cutout 386x480 ini (terverifikasi: match 3-0, 57 PERFECT, mulut
  small/wide kelihatan benar, 0 PAGEERROR). JANGAN ubah audio, lip-sync,
  atau anchor mulut. JANGAN pakai atlas, jangan pakai pitch-up atlas.
- Struktur rig percobaan ke-1 SUDAH ADA di `index.html` ini dan JANGAN
  dibangun ulang dari nol: `foxRigPrepare()` (4 polys → masks → parts
  arm/head/fist/body/portrait), `foxyRig()` (gambar parts dengan transform
  + tilt), gate `?foxrig=1` (`FOX_RIG`; default OFF, path normal tidak
  tersentuh), `foxPose` fps LOW?6:12 + lift smoothing, confetti dimatikan
  di LOW. Yang SALAH hanya geometrinya (lihat bawah).

## TUGAS — HANYA PERBAIKI GEOMETRI RIG (skala ulang ke 386x480)

Semua geometri rig diukur di cutout webp resmi 412x512 — SALAH untuk
cutout 386x480 yang dipakai sekarang. Buktinya: polys di `foxRigPrepare`
mengandung koordinat sampai x=412, padahal lebar gambar cuma 386.

### Bukti ukur (sudah diverifikasi koordinator, kamu WAJIB cek ulang)

- Kedua gambar itu konten yang SAMA, framing sama, hanya skala beda:
  rasio aspek identik (412/512 = 0,8047; 386/480 = 0,8042); mask alpha
  386x480 di-upscale ke 412x512 vs mask 412x512 asli: IoU **0,919**
  (sisa 8% = rasterisasi tepi, bukan beda gambar); bbox alpha keduanya
  full-frame (0..W, 0..H), tanpa offset.
- Faktor skala terukur: **sx = 386/412 = 0,93689; sy = 480/512 = 0,9375**.
- Cross-check landmark independen di 386x480: piksel putih moncong di
  x=200 mencapai y=120..206 (dasar dagu y≈206) — cocok dengan pivot
  kepala hasil skala (198,206). Anchor mulut .518/.31 → (200,149) di
  386, (213,159) di 412 — rasio 0,939/0,937, konsisten.
- Landmark visual lain (cek di `/tmp/v893-webp-0.webp`): ujung megaphone
  x=0 di y≈140; kepalan kanan x sampai 385 di y≈200-220; puncak topi
  y=0; waistband y≈320-335; sepatu y≈430-475.

### Yang harus diubah — HANYA 2 tempat di `index.html`

1. **Ke-4 polys di `foxRigPrepare`** — skala tiap verteks dengan
   (sx=386/412, sy=480/512), dibulatkan ke integer. Hasil yang
   diharapkan (WAJIB pakai ini kecuali pengukuran ulangmu membuktikan
   ada verteks yang meleset >3px dari tepi fitur di mask 386x480 —
   kalau begitu pakai hasil ukurmu dan laporkan selisihnya):
   - arm:
     `[[0,61],[136,61],[141,90],[141,104],[137,109],[141,120],[158,129],[163,148],[160,167],[144,173],[139,184],[137,191],[154,192],[163,206],[166,230],[160,263],[144,282],[98,290],[80,269],[71,222],[66,178],[0,183]]`
   - head:
     `[[136,0],[386,0],[386,179],[314,179],[292,192],[278,198],[261,204],[223,220],[196,212],[169,199],[157,183],[155,167],[163,154],[158,131],[143,119],[137,109]]`
   - fist:
     `[[309,167],[386,167],[386,270],[360,296],[322,303],[297,288],[286,268],[285,235],[291,215],[303,206]]`
   - body:
     `[[126,183],[288,183],[309,208],[309,272],[287,308],[286,336],[135,336],[131,287],[150,270],[156,225],[150,206]]`
2. **Ke-4 pivot di `foxyRig`** — skala yang sama:
   - kepala `(211,220)` → **(198,206)** (2 tempat: branch `head` dan
     branch badan — ubah KEDUANYA)
   - badan `(210,358)` → **(197,336)**
   - fist `(310,235)` → **(290,220)**
   - arm `(161,226)` → **(151,212)**

### Yang TIDAK BOLEH diubah

- Data URI cutout `FXI.src`, audio, `FOX_LIPS`, `foxMouth`,
  `foxPose`, trigger bicara, `FOX_RIG` gate, perilaku LOW, dan semua
  sistem game. Jangan ubah file lain kecuali README.md (changelog
  v8.9.4, jujur soal batasan rig) bila perlu.
- Aturan prompt asli tetap berlaku: suara `pb1_cartoon_08` (jangan
  atlas, jangan pitch-up); kedip: mata cutout sudah `^^` (implementasi
  paling jujur, laporkan kalau tidak bisa); ekor: laporkan jujur kalau
  tidak bisa dipotong rapi dari cutout depan; kalau rig tidak muat
  bersih, bangun sebagai modul terpisah dan laporkan supaya Max
  putuskan versinya — jangan paksakan masuk. Satu file HTML offline.

## VERIFIKASI (wajib, laporkan apa adanya — bukan cuma klaim)

Lingkungan: mesin sedang berat (load tinggi, verifikasi headless sering
ke-starve CDP) — untuk verifikasi pakai **HEADED Chromium di Xvfb :99**
(`HEADLESS=0`; Xvfb sudah terinstal `/usr/bin/Xvfb`; start dengan
`Xvfb :99 -screen 0 1280x720x24 &` lalu kill pakai PID, JANGAN `pkill -f`).
Pola verifikasi yang terbukti ada di
`/home/hatch/workspace/cloud9-jetbrains/demo-video/`:
`launch.mjs`, `driver.mjs`, `verify-v894.mjs` (cek `?foxsay=1|2|3`,
match penuh, 0 PAGEERROR). Perintah verifikasi match percobaan ke-1 ada
di `.junie/junie-puppet-rig-v894.log` — pakai sebagai pola (driver
`playMatchInPage`, audit lip-sync `foxPose`, `dt`, `lows`, `badBeat`).

1. `node --check` pada script hasil ekstrak + `git diff --check`.
   Diff terhadap base HARUS hanya menyentuh polys + pivots di atas
   (plus README bila perlu) — kalau diff melebar ke mana-mana, revert
   dan ulangi dengan hati-hati.
2. Cek numerik geometri (sebelum screenshot): tiap verteks poly hasil
   skala harus berada ≤3px dari tepi fitur yang sama di mask alpha
   `/tmp/v893-webp-0.webp` (cek dengan skrip, mis. Python PIL: uji
   titik di dalam/luar mask di sekitar tiap verteks kunci — leher,
   bahu, pergelangan megaphone, kepalan). Laporkan hasilnya.
3. `?foxrig=1` (LOW mati): match penuh 3-0, 0 PAGEERROR, lip-sync
   0 error, `badBeat` 0. Screenshot (simpan di
   `/home/hatch/workspace/cloud9-jetbrains/demo-video/`, nama
   `foxy-rig-v894b-*.png`): idle, bicara kalimat 1 (mulut terbuka,
   mid-line), cheer (lengan terangkat), sad — tiap pose HARUS terbaca
   bedanya. WAJIB juga screenshot pose dengan kepala di-tilt dan lengan
   terangkat (rig dalam posisi ekstrem) dan bandingkan dengan render
   base (tanpa rig) di titik potongan leher/bahu: parts HARUS menempel
   di badan, tidak boleh ada lubang/ghosting/tearing yang kelihatan.
   Buka dan LIHAT SENDIRI tiap screenshot sebelum mengklaim.
4. `?foxrig=1&low=1`: match penuh 3-0, LOW tetap 1, 0 PAGEERROR,
   FPS tidak jatuh (bandingkan `dt` p95/avg dengan match LOW tanpa rig).
5. Path default (tanpa flag): attract + `?foxsay=1/2/3` tetap benar
   (jangan rusak yang sudah jadi) — jalankan `verify-v894.mjs` atau
   setara dan laporkan skornya.
6. Laporkan di akhir: polys + pivot baru yang AKHIRNYA dipakai (kalau
   beda dari yang diharapkan di atas, tulis keduanya + alasan),
   ukuran file + md5 `index.html` sesudah, daftar screenshot bukti
   (path lengkap), hasil verifikasi (skor match, PAGEERROR, FPS/LOW,
   lip-sync errors), bagian yang jalan, bagian yang tidak bisa
   dipotong rapi + solusinya, dan penilaianmu apakah rig muat bersih
   di v8.9.4 atau harus jadi modul/versi terpisah.
- JANGAN commit, JANGAN push.
