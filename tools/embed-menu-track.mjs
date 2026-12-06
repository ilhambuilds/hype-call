// tools/embed-menu-track.mjs — reproduce the rev28 §2.6 menu-track step.
//
// The menu music ("Chip Tune Beat", CC0 — see CREDITS.md) is stored in the
// repo as its ORIGINAL file (assets/audio/menu-track-original.mp3, mono
// 64 kbps, 917,673 bytes) and embedded into index.html as a base64 data
// URI. This script re-encodes it to mono 32 kbps (458,937 bytes) and
// swaps the MENU_TRACK literal in index.html, exactly as rev28 did.
//
// Usage (from the repo root):
//   ffmpeg must be on PATH.
//   node tools/embed-menu-track.mjs [--check]
// --check only verifies the embedded track matches a fresh 32 kbps
// re-encode of the original (no file is modified).
//
// Why 32 kbps: the listen comparison for rev28 measured RMS per segment
// within ~5% of the 64 kbps original, with no clearly audible loss —
// and it saves 458,736 bytes (file 4,504,884 -> 3,894,124, -13.5%).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const original = path.join(root, 'assets/audio/menu-track-original.mp3');
const indexHtml = path.join(root, 'index.html');
const tmp = path.join(root, '.menu-32k.tmp.mp3');
const checkOnly = process.argv.includes('--check');

const b64 = (buf) => buf.toString('base64');
const reencode = () => {
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', original, '-ac', '1', '-ar', '44100', '-b:a', '32k', tmp], { stdio: 'inherit' });
  const buf = fs.readFileSync(tmp);
  fs.unlinkSync(tmp);
  return buf;
};

const html = fs.readFileSync(indexHtml, 'utf8');
const m = html.match(/MENU_TRACK='data:audio\/mpeg;base64,([A-Za-z0-9+/=]+)'/);
if (!m) { console.error('MENU_TRACK not found in index.html'); process.exit(1); }
const embedded = Buffer.from(m[1], 'base64');
const fresh = reencode();
console.log('original :', fs.statSync(original).size, 'bytes (mono 64 kbps)');
console.log('re-encode:', fresh.length, 'bytes (mono 32 kbps)');
console.log('embedded :', embedded.length, 'bytes');
if (checkOnly) {
  const same = embedded.equals(fresh);
  console.log(same ? 'CHECK OK: embedded track matches a fresh re-encode of the original.'
                   : 'CHECK FAIL: embedded track differs from a fresh re-encode.');
  process.exit(same ? 0 : 1);
}
const next = html.replace(
  /MENU_TRACK='data:audio\/mpeg;base64,[A-Za-z0-9+\/=]+'/,
  `MENU_TRACK='data:audio/mpeg;base64,${b64(fresh)}'`,
);
fs.writeFileSync(indexHtml, next);
console.log('index.html updated. New size:', Buffer.byteLength(next), 'bytes.');
