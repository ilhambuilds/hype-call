# BRIEF — HYPE CALL v8.9.4 PASS 2: Teknik animasi FOXY (lip-sync keyframe + gerak)

Repo lokal: `/home/hatch/workspace/cloud9-jetbrains/hype-call/` (clone, HEAD lokal
56c3fb4 = v8.9.3, tapi `index.html` + `README.md` sudah berisi PASS 1 v8.9.4
UNCOMMITTED: index.html 430.602 byte, md5 45ccc292a3272f8f45966ae0150b6850,
README `Current version: **v8.9.4**`). Kerjakan DI file `index.html` clone ini,
LANJUTKAN dari state pass 1 — jangan revert perubahan pass 1.
JANGAN commit, JANGAN push, JANGAN fresh clone. JANGAN sentuh kode audio game
(`bpop` tetap tidak ada; musik/sfx jangan diubah). File tetap single HTML
offline, tanpa aset eksternal/font/dependensi baru. Jangan rusak: mode LOW,
booth/board (`?booth=1`, `?board=1`), leaderboard, sudden death, kalibrasi,
60fps, dan semua yang pass 1 bangun (cutout webp resmi, 3 mp3 atlas base64,
trigger startRound/endBeat/endMatch, guard anti-beat, bubble wrap, hook
`?foxsay=1|2|3`).

## 1. LIP-SYNC = KEYFRAME JSON PRECOMPUTED (deterministik, murah di HP lemah)
JANGAN pakai AnalyserNode / MediaElementSource / analisa audio real-time.
JSON SUDAH DIGENERATE (default script, --fps 12 --hold 2 --lead 30, terverifikasi):
- `/home/hatch/workspace/cloud9-jetbrains/demo-video/foxy/foxy-line1-lipsync.json`
  (3,36 dtk, 40 frame, 7 keyframe, 3 emphasis, tanpa warning)
- `/home/hatch/workspace/cloud9-jetbrains/demo-video/foxy/foxy-line2-lipsync.json`
  (3,65 dtk, 43 frame, 8 keyframe, 3 emphasis, tanpa warning)
- `/home/hatch/workspace/cloud9-jetbrains/demo-video/foxy/foxy-line3-lipsync.json`
  (2,45 dtk, 29 frame, 7 keyframe, 2 emphasis, tanpa warning)
- Format per file: `meta`, `keys` run-length `[{t, shape, frames}]`,
  `frames` (indeks bentuk per frame: 0=closed 1=small 2=wide 3=o),
  `emphasis [{t, strength}]`, `blink []` (mati).
- Skrip sumber (jangan diubah): `/home/hatch/workspace/cloud9-jetbrains/foxy_lipsync.py`.
- Embed JSON secara RINGKAS di index.html (cukup `keys` + `frames` + `emphasis`
  per kalimat) di samping audio base64 pass 1.
- Cara pakai: saat line N berbunyi, mulut mengikuti timeline JSON dari waktu
  mulai yang sama (lead 30ms SUDAH diterapkan di JSON, jadi audio dan mulut
  jalan bareng dari t=0). GANTI flap timer ~7 Hz dari pass 1 dengan ini.
- Gambar mulut: 4 bentuk gaya pixel-art FOXY di atas cutout, anchor sama
  seperti pass 1 (cx 0.529, cy 0.369, w 0.240, h 0.100 dari ukuran natural
  gambar): closed = garis tipis/senyum, small = elips gelap kecil,
  wide = elips merah-gelap besar terbuka, o = lingkaran "O" kecil.
  PERHATIAN: mulut di cutout SUDAH terbuka (merah) — untuk bentuk
  closed/small, tutup dulu area mulut dengan warna bulu wajah (sample dari
  piksel di sekitar mulut) baru gambar bentuknya; untuk wide/o, gambar di
  atas mulut yang ada. JANGAN tempel frame mulut dari video (pose loncat).
- Emphasis -> anggukan kepala: di tiap titik emphasis, tambah pulsa
  angguk/miring kepala kecil.
- Mode LOW: keyframe mulut murah (tanpa analisa audio) — tidak perlu
  penanganan LOW tambahan selain guard suara yang sudah ada.
- CATATAN WIDE DOMINAN (sudah dicek koordinator): bentuk wide 55-56% frame di
  ketiga kalimat (run wide terpanjang ~13 frame = 1,08 dtk); audio TTS memang
  keras dan sustained, JSON w60/w75 tidak mengubah hasil, jadi pakai JSON
  default ini. Mitigasi di game: anggukan emphasis bergerak selama run wide,
  ada jeda closed antar-frasa, dan mulut tampil kecil di layar. Kalau di
  screenshot verifikasi mulut kelihatan kebuka terus, CATAT itu di laporan —
  nanti bisa tukar ke JSON w75
  (`foxy-lineN-lipsync-w60.json` / `-w75` di folder foxy yang sama).

## 2. POP-IN overshoot
Saat FOXY muncul, skala 0% → 112% → 100% dalam ~8 frame (0,27 detik),
ease-out, jangan linear.

## 3. NAPAS IDLE
Skala vertikal ±2% siklus 1,5-2 detik + goyang ±1-2°.

## 4. BOUNCE DI BEAT
120 BPM = 1 beat 0,5 detik — squash kecil ~4% tiap beat, lebih besar di awal
bar (tiap 2 detik). Sinkron ke jam beat game saat fase BEAT kalau ada; kalau
tidak ada, pakai wall clock.

## 5. FOLLOW-THROUGH
Megafon + lengan bergerak sedikit telat dari badan. CATATAN: cutout adalah
SATU gambar datar — kalau megafon tidak bisa digerakkan independen tanpa
artefak, dekati dengan rotation lag seluruh sprite dan DOKUMENTASIKAN kenapa
versi literal di-skip (di kode sebagai komentar + di laporan akhir). Jangan
hack gambar.

## 6. GAYA PIXEL-ART
Gerakan di 10-15 fps (kuantisasi waktu animasi FOXY, ganti pose tiap 2-3
frame) walau game 30 fps.

## 7. KEDIP + MIRING KEPALA
Kedip acak tiap 3-5 detik (3 frame) + miring kepala sedikit di kata yang
ditekankan. CATATAN: mata cutout referensi sudah berupa busur tertutup bahagia
(^^) — kedip mungkin N/A; kalau begitu, dokumentasikan dan skip (jangan gambar
mata terbuka palsu). Miring kepala = pulsa rotasi kecil saat puncak amplitude /
titik emphasis (lihat §1).

## 8. BATAS
FOXY tetap ~15-20% layar, di pojok yang tidak menutup lane. Suara tetap
atlas — jangan rekam suara baru, jangan pakai audio video. Kalimat FOXY di
game tetap maksimal pendek (3 kalimat atlas yang sudah disetujui, sudah
di-embed pass 1). Yang sudah ada (reaksi PERFECT/HYPE BURST, idle, cheer,
sad) JANGAN diulang.

## 9. README
Tetap v8.9.4 (TANPA bump versi — pass ini bagian dari v8.9.4). Perpanjang
baris changelog v8.9.4 dengan jujur: lip-sync kini keyframe JSON precomputed +
animasi FOXY (pop-in, napas idle, bounce beat, follow-through). Sebutkan yang
di-skip (kedip N/A karena mata ^^, follow-through literal di-skip karena
cutout datar) kalau memang di-skip.

## 10. Self-check sebelum selesai
- `node --check` pada JS inline `index.html`; tidak ada placeholder; 3 data URI
  audio + 1 data URI webp pass 1 masih ada dan identik dengan file sumber;
  `bpop` tetap tidak dipanggil; JSON lip-sync ter-embed (3 kalimat, keys +
  frames + emphasis).
- Headless load cepat (file://): attract tampil, `FXR==1`, 0 PAGEERROR;
  `?foxsay=1` masih memutar line 1 dengan mulut mengikuti keyframe.
- Screenshot attract + end screen untuk cek mulut tidak kebuka terus dan
  FOXY tidak menutup lane.
- Laporkan: ukuran file akhir (byte), md5, teknik mana yang diterapkan /
  di-skip + alasannya, dan apa pun yang TIDAK sempat dicek.
  JANGAN commit, JANGAN push — koordinator yang verifikasi + laporkan ke Max.
