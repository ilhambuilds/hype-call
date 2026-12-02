# BRIEF — HYPE CALL v8.9.4: FOXY ngomong (atlas) + cutout resmi webp

Repo lokal: `/home/hatch/workspace/cloud9-jetbrains/hype-call/` (clone, HEAD lokal
56c3fb4 = v8.9.3, SUDAH LIVE di Pages). Kerjakan DI file `index.html` clone ini.
JANGAN commit, JANGAN push, JANGAN fresh clone. JANGAN sentuh kode audio game
(`bpop` tetap tidak ada; musik/sfx jangan diubah). File tetap single HTML offline,
tanpa aset eksternal/font/dependensi baru. Jangan rusak: mode LOW, booth/board
(`?booth=1`, `?board=1`), leaderboard, sudden death, kalibrasi, 60fps.

## 1. Ganti sumber cutout FOXY: frame video → webp resmi
- File baru (SUDAH disiapkan, terverifikasi): `/home/hatch/workspace/cloud9-jetbrains/demo-video/foxy/foxy-ref-cutout-512.webp`
  (412x512 RGBA, 64.264 byte, potret resmi yang sama dengan referensi ilham,
  background navy di-chroma-key, tepi pixel-art bersih, mulut TERBUKA).
- Ganti data URI `FXI.src='data:image/webp;base64,...'` yang sekarang (cutout
  386x480 dari frame video, mulut tertutup) dengan webp baru ini sebagai base64.
  `FXA` dihitung otomatis dari naturalWidth/Height; kanvas varian sad `FXS`
  diturunkan otomatis dari `FXI` — jangan ubah logika itu.
- Periksa layar yang memakai `foxy(..., head=true)` (crop 44% atas): dengan gambar
  baru, 44% atas = topi + telinga + megaphone. Pastikan tampilannya tetap benar
  (screenshot attract + end screen). Kalau crop kepala jadi aneh, sesuaikan
  fraksi crop-nya, jangan paksa.
- Alasan ganti (jujur, buat README): sumber resmi + mulut terbuka → lip-sync
  bisa dibuat; tepi sama bersihnya dengan cutout frame video.

## 2. FOXY ngomong (suara atlas, 3 kalimat yang sudah disetujui ilham)
Audio SUDAH jadi, jangan generate ulang:
- `/home/hatch/workspace/cloud9-jetbrains/demo-video/foxy/foxy-line1.mp3`
  "First to three rounds. Beat me if you can." (3,36 dtk)
- `/home/hatch/workspace/cloud9-jetbrains/demo-video/foxy/foxy-line2.mp3`
  "The crowd is on fire. Your move, coach." (3,65 dtk)
- `/home/hatch/workspace/cloud9-jetbrains/demo-video/foxy/foxy-line3.mp3`
  "Play it now — if you dare." (2,45 dtk)
Embed ketiganya sebagai base64 data URI (pola sama seperti font Patrick Hand).

Kode referensi (SUDAH JADI + TERVERIFIKASI di build lama, jangan tulis ulang dari
nol — adaptasi ke struktur file v8.9.3 ini): patch
`/home/hatch/workspace/cloud9-jetbrains/junie-v893-superseded/v893-junie.patch`
+ catatan `NOTE.md` di folder yang sama. Cari nama-nama ini di patch:
`foxAudio`, `foxSay(line)`, `foxStop()`, `foxFinish()`, `foxVolume()`,
`FOX_LINES`, `FOX_DURATIONS=[3360,3650,2450]`, trigger di `startRound` /
`endBeat` / `endMatch`, elips mulut lip-sync, `foxBox(..., speech)`,
hook debug `?foxsay=1|2|3`.

Aturan main (keputusan ilham, JANGAN dilanggar):
- Mainkan HANYA di 3 momen jarang: line 1 saat `startRound()` ronde 1 (fase
  'call'); line 2 saat `endBeat()` (menang ronde / comeback); line 3 saat
  `endMatch()` (akhir match). JANGAN PERNAH saat fase BEAT/kombo.
- Guard: tidak main kalau `S=='beat'` atau mode BOARD; tidak tumpang tindih
  (satu line jalan → line lain antre/dibatalkan); `foxStop()` dipanggil sebelum
  beat dimulai; volume 0.9 normal / 0.7 saat LOW; ikut mute game yang sudah ada
  (`VOL[vi]`); fallback timer durasi kalau event audio tidak jalan.
- Bubble teks: PAKAI ULANG elemen bubble DOM yang sudah ada (`fxB`, dipakai
  bubble acak poke). Kalimat talking PANJANG — harus WRAP (max-width
  ~min(70vw, 340px), whiteSpace normal), jangan nowrap seperti line poke.
  Bubble talking menang atas bubble poke; saat `foxSpeaking`, bubble poke
  ditekan (jangan menimpa kalimat yang sedang diucapkan).
- Lip-sync: gambar elips mulut di `foxy()` SETELAH `drawImage`, dalam transform
  yang sama. Anchor mulut pada gambar baru (fraksi ukuran natural gambar):
  pusat x 0.529, y 0.369, lebar maks 0.240, tinggi maks 0.100. Elips membuka/
  menutup ~7 Hz selama `foxSpeaking` (flap timer sederhana, tanpa analisa audio).
  Saat `head=true` (crop kepala), mulut tidak terlihat — jangan gambar elips.
  Saat mood sad, jangan paksa mulut bicara.
- Hook debug: `?foxsay=1|2|3` memutar line tsb di attract (buat verifikasi).

## 3. README
- `Current version:` → **v8.9.4**.
- Tambah satu baris changelog (jujur): v8.9.4 — cutout FOXY kini dari webp resmi
  (bukan frame video); FOXY ngomong 3 kalimat atlas di momen jarang (awal match /
  menang ronde / akhir match), lip-sync + bubble, tidak pernah saat beat.

## 4. Self-check sebelum selesai
- `node --check` pada JS inline `index.html`; tidak ada placeholder; 3 data URI
  audio ada; 1 data URI webp baru ada; `bpop` tetap tidak dipanggil.
- Headless load cepat (file://): attract tampil, `FXR==1`, 0 PAGEERROR.
- Laporkan: ukuran file akhir (byte), md5, dan apa pun yang TIDAK sempat dicek.
  JANGAN commit, JANGAN push — koordinator yang verifikasi + laporkan ke Max.
