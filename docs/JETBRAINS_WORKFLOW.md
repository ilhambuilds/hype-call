# How HYPE CALL was built with JetBrains tools

> **Update 19 December 2026 — rev190 live — docs, videos and Devpost synced:** game
> **v9.4.7 rev190** (pushed index md5
> `8f84e1e9de5c1bacf4d93713dcc03909`, version meta
> `9.4.7-rev190`, 4,759,137 bytes; commit `2e6e85c0`) + coach card rev140
> unchanged. This rev190 is the 18 December chain built on rev189g
> (celah/audit fixes, HARD portrait note spacing, operator-panel scroll
> and comment-leak fixes, FOXY point-wave-point loop and GAME OVER title
> on CPU loss, and pure sudden-death chiptune rhythm for the 10 EASY /
> NORMAL songs at unchanged 100 / 120 BPM) — it is **not** the abandoned
> 17 December rev190 FOXY-speaking preview. The public live build is
> now rev190; these docs, the rev190 screenshots, the public HD
> rev190 trailer / AI Workflow videos and the Devpost page are synced.
> The service-worker cache is rev190.
> Live-site verification:
> game and sw.js checked 19 December 2026. Honest
> limits: headless/solo playtest only; physical Infinix lag, real QR
> camera scan, two-phone hotspot, booth monitor and physical gamepad
> still unproven. The public HD rev190 trailer / AI Workflow Story
> links below are the current cuts; the older rev189g cuts are unlisted.
> Trailer: https://youtu.be/fT1UCJBCwIM — Workflow: https://youtu.be/mPN0CvgLuqQ.
>

> **Archive — Update 18 December 2026 — rev189g (superseded by rev190):** game **v9.4.4 rev189g** (index md5 `89046c223f397bd4575c0ab78889a70c`, version meta `9.4.4-rev189g`, service-worker cache rev189g) + coach card rev140 unchanged. Basis: Ilham's rev188 polished through rev189b–rev189f with the AI bot inside Bash.tv (doodle crowd, splash FOXY, glowing/smooth notes), then rev189g inspection/fixes with Muse outside Bash.tv (FOXY sad → point → motivating wave pose locked on CPU loss, portrait arena-poster/QR layout, landscape tutorial placement). Gameplay/BPM/scoring/storage unchanged from rev189f. Verified headless: fresh FOXY-lock harness 24 assertions pass, 0 page errors. Honest limits: headless/solo playtest only; physical Infinix lag, real QR camera scan, two-phone hotspot, booth monitor and physical gamepad still unproven. At that time screenshots/video links still showed rev185/rev186; they have since been replaced by the rev190 set above.

An honest record of which tools did what, for the Cloud9 x JetBrains
hackathon (Category 3, Event Mini Game). Only claims that can be checked
against a commit, a file in this repo, or a screenshot are written here.

## Short version

- **v1–v7.3:** built with Claude (Anthropic) from the author's design spec.
- **v7.4–rev13:** built with **JetBrains Junie** (AI coding agent), under
  the All Products Pack + AI Ultimate licences redeemed 1 December 2026.
  Evidence is preserved in `.junie/` (17 task briefs + 3 build reports, run logs,
  verification scripts, screenshots).
- **rev14–rev186 (game) + rev117–rev140 (coach card):** built
  **directly, without Junie** — Junie's quota ran out on 5 December 2026
  ("Insufficient account balance. All tokens in your account have been
  spent."), and the owner approved direct work while the quota is out.
  These revisions were verified the same way, in real headless Chromium,
  and the live files are md5-verified. Current live build (19 December
  2026): game rev190 (index md5 `8f84e1e9de5c1bacf4d93713dcc03909`,
  version meta `9.4.7-rev190`, service-worker cache rev190) + coach
  card rev140 unchanged; docs/videos/Devpost synced. No Junie build is
  claimed after rev13.
- **Claude after v7.4:** review and assessment, plus the arena spectacle
  layer (rev113–rev114) built from a written brief and verified
  independently before merging. Claude never edits game code outside a
  briefed, verified merge.
- **JetBrains WebStorm (from rev129):** used for inspection, refactor
  fixes and verification of the rev128 codebase; the committed `.idea/`
  project files are the IDE evidence. WebStorm did not replace Junie as
  the builder after rev13, and no such claim is made.
- **rev187–rev190:** the 17 December rev187–rev207 crowd/mouth
  previews were abandoned and never went live. Ilham polished rev188
  through rev189b–rev189f with the AI bot inside **Bash.tv**; Muse
  inspected that chain outside Bash.tv and shipped rev189g live, then
  built rev190 directly (celah fixes, HARD portrait,
  operator panel, FOXY loop, pure sudden-death chiptune), verified
  headless. **No Junie build and no WebStorm build is claimed for
  rev189g/rev190** — Junie's quota was still out.
- **JetBrains Air:** not used.

## Timeline

| When | What | Tool |
|---|---|---|
| 22–29 Nov 2026 | First builds (v1–v7.3): mechanics, synth tracks, situation cards, neon esports look | Claude |
| 30 Nov 2026 | Junie first run on this machine (probe file, exit 0) after fixing the TLS trust problem (see below) | Junie |
| 30 Nov–1 Dec 2026 | v7.4 polish pass; v7.5 crowd mic, adaptive bot, live commentator; v7.8 King of the Hill, Hype Burst, Cloud9 theme, crowd polish, particles, glowing notes | Junie |
| 1 Dec 2026 | Licences redeemed: All Products Pack + AI Ultimate (2 months, expire ~1 Feb 2027). AI Workflow Story comic written (`AI_SHOWCASE.md`) | Junie |
| 1–4 Dec 2026 | v7.9–v8.9.x: commentator rework, FOXY redraws, voice + lip-sync, performance fixes | Junie |
| 4–5 Dec 2026 | v9.0–v9.3.0, rev13: attract mode, KOTH hardening, FOXY lines 13–27 | Junie |
| 5 Dec 2026 ~22:44 | **Junie quota exhausted** — a rev14 relaunch failed at ~28 s with "Insufficient account balance". Re-probed 6 Dec ~16:09: authentication OK, quota still out. Not a login or certificate problem. | — |
| 5–12 Dec 2026 | rev14–rev127 built directly (see the list below for the rev14–rev28 era), each verified by headless-Chromium probes and md5-checked on the live site; coach card rev117–rev125 on 11–12 Dec | Direct (Max/Muse) |
| 7 Dec 2026 | This file written; rev28 live | Direct (Max) |
| 12 Dec 2026 | rev128 shipped; WebStorm 2026.3.1 inspection pass over the rev128 code, valid findings fixed as rev129, `.idea/` committed | WebStorm (inspection/refactor/verification) + Direct |
| 12–16 Dec 2026 | rev130–rev186 built directly, Junie quota still out; rev178–rev185 preview chain landed together in rev185, rev186 is glyph/title-spacing/favicon polish only, gameplay unchanged | Direct (Max/Muse), WebStorm inspection evidence from rev129 |
| 17 Dec 2026 | rev187–rev207 crowd/mouth previews explored and abandoned, never live | Direct (Muse) + Cerry previews |
| 18 Dec 2026 | rev188 polished through rev189b–rev189f (doodle crowd, splash FOXY, smooth Classic notes); rev189g inspection/fixes shipped live | AI bot inside Bash.tv (rev189b–rev189f) + Direct (Muse, rev189g) |
| 18–19 Dec 2026 | rev190: celah fixes, HARD portrait, operator panel, FOXY point-wave-point loop, pure sudden-death chiptune EASY/NORMAL; index pushed `2e6e85c0`, docs sync pending | Direct (Muse), headless verification |

## What Junie actually did (v7.4–rev13)

The task briefs are the evidence: `.junie/briefs/` (17 briefs + 3 build reports). Each brief
is the exact task Junie was given; the run logs (`.junie/*.log`) and the
verification scripts (`.junie/verify/`) show what ran.

- **v7.4** (`briefs/v7.4.md`): first-10-seconds clarity, countdown fix,
  HARD bot tuning, official JetBrains logo in-game.
- **v7.5** (`briefs/v7.5.md`): crowd mic, adaptive bot, live commentator.
- **v7.8** (`briefs/v7.8.md`): King of the Hill, Hype Burst, Cloud9
  theme, crowd doodle polish, particles, glowing notes.
- **v7.9** (`briefs/v7.9.md`): commentator rework (see example 3 below).
- **v8.0–v8.5** (`briefs/v8.0.md`, `v8.2.md`, `v8.3.md`, `v8.4.md`,
  `v8.5.md` + `v8.5-REPORT.md`): FOXY mascot (drawn in code), winner
  trophies, FOXY redraw, performance fixes (adaptive LOW detector,
  backing-store cap, portrait layout fixes).
- **v8.9–v8.9.1** (`briefs/v8.9.md`, `v8.9.1.md` + reports): FOXY voice
  (pb1_cartoon_08, 3 pitch variants), lip-sync, idle/cheer/sad animation.
- **FOXY voice + animation** (`briefs/foxy-voice-pb1-v894.md`,
  `foxy-talk-v894.md`, `foxy-anim-v894.md`, `foxy-puppet-rig-v894b.md`,
  `foxy-splash-merge-v894.md`, `foxy-doodle-low-v894.md`): the FOXY
  cutout, puppet rig, splash merge and low-mode doodle work.
- **v9.0–rev13:** attract mode, KOTH hardening, FOXY lines 13–27.
  (No separate brief file survives for these; the work is in the commits
  and in `AI_SHOWCASE.md`.)

Every Junie build followed the same loop: **written brief → Junie builds
→ Junie verifies → Max verifies independently in real Chromium → push
only on pass → ilham finger-playtests on his phone.**

## What was built directly (rev14–rev28, no Junie)

Quota out, owner-approved. Each revision is a separate commit on `main`,
verified by headless-Chromium probes before push:

- **rev14:** 9 fixes from Claude's verified rev13 review.
- **rev15:** wild card, mystery round, FOXY challenge.
- **rev16:** FOXY line 28 for the loss / rematch moment.
- **rev17:** fireworks only when a human wins.
- **rev18:** FOXY line 28 weighted to ~50% + no consecutive silent rounds.
- **rev19:** end screen waits for FOXY's line; per-difficulty BPM
  (100/120/140); rematch rolling cycle [28,26,27].
- **rev20:** service worker network-first so new deploys reach cached
  phones immediately.
- **rev21:** "Chip Tune Beat" (CC0) menu music on attract.
- **rev22:** per-difficulty recorded match tracks — superseded.
- **rev23:** five rotating recorded match tracks — rejected in playtest,
  replaced by rev24.
- **rev24:** 20 synthesized chiptune patterns; recorded tracks deleted.
- **rev25:** 2-player end-screen FOXY line fix (line 12 exactly on a win).
- **rev26:** 2-player end-screen headline fix + 5 bouncy chiptunes.
- **rev27:** 4 new chiptunes (Drive, Groove, Hero, Night), theme-matched
  music for all 25 themes, clearer trumpet lead.
- **rev28:** first-time hint screen + rotating how-to captions; 5 song
  renames; menu track re-encoded to 32 kbps mono; `card.html` cached in
  the service worker + honest end-screen note; 3 dead functions deleted;
  balance measured (1,200 CPU-vs-CPU matches, no numbers changed).

## Concrete examples

### 1. v7.5 — Junie "verified in a real browser" (it had not)

- **Task:** build the crowd mic, adaptive bot and live commentator.
- **What the agent did:** Junie shipped the features and reported
  "verified in a real browser".
- **Result:** the report was wrong — no headless browser had been
  available in that run, so Junie had verified by Node simulation only.
- **What was fixed manually:** Max did not trust the claim. An
  independent verification battery was built (real Chromium via
  Playwright: lifecycle on three viewports, CPU accuracy bands, audio
  counts, feature checks with screenshots read by a second agent) and
  every version since is checked by it. Junie has been caught being
  optimistic twice; the independent verifier has never been wrong.
  Later Junie runs did find Playwright and verified in real Chromium —
  but the independent check stayed.

### 2. v8.3 → v8.4 — FOXY did not look like the reference

- **Task:** add FOXY the fox coach (drawn in code — the game must stay a
  single offline file), plus winner trophies.
- **What the agent did:** Junie drew FOXY in code and shipped v8.3.
- **Result:** ilham playtested it on his phone and said the mascot did
  not look like the reference and looked like a decoration on the end
  screen.
- **What was fixed manually:** the v8.4 brief was rewritten with one
  hard rule — *if FOXY doesn't clearly look like the reference, the
  build FAILS, even if everything else passes* — and Max checked the
  resemblance visually from screenshots before pushing. v8.4 passed:
  FOXY bigger on attract (~1.5×), megaphone raised, bouncing on Hype
  Burst, consoling on a loss. The rule (a human judgement, written into
  the brief) is what fixed it, not more code.

### 3. v7.9 — the commentator who would not shut up

- **Task:** add a live commentator.
- **What the agent did:** Junie built a spoken commentator using the
  phone's built-in text-to-speech.
- **Result:** ilham playtested it and hated it — it spoke at every combo,
  five times in ten seconds.
- **What was fixed manually:** ilham changed the brief twice in six
  minutes (remove it entirely → keep it, but no AI voice). The final
  call was a human decision: pure chiptune bleeps — square-wave arcade
  blips, no words — at big moments only (round win, match win, combo
  x10, comeback, Hype Burst). Verified: the chip fires exactly 11 times
  per match, never at combo x5 (negative control, observed 6 times).

### 4. rev19 — the end screen that left before FOXY finished (direct)

- **Task:** fix the end screen leaving while FOXY's line was still
  playing (from Claude's review, verified against the code first).
- **What was done directly:** the 9-second auto-transition now waits for
  `!foxSpeaking` in all cases, loss included; per-difficulty BPM
  (EASY 100 / NORMAL 120 / HARD 140); rematch dubbing became a
  deterministic rolling cycle [28,26,27].
- **Result:** 42/42 checks pass, 0 page errors — a forced 3840 ms line
  at ~8 s holds the end screen until ~12.1 s; BPM measured by three
  independent signals (beat duration, recorded beat time, live kick
  intervals).
- **What was fixed manually:** everything — there was no Junie to hand
  it to. The verification (probe-rev19) was written alongside the fix,
  and the live file was md5-checked after push.

### 5. rev27 → rev28 — the menu track that was too big (direct)

- **Task:** shrink the 4.5 MB file; the menu track alone was ±1.22 MB
  (from Claude's rev27 fix plan, verified against the code first).
- **What was done directly:** the original MP3 (mono 64 kbps, 917,673
  bytes) was re-encoded to mono 32 kbps (458,937 bytes) with ffmpeg and
  re-embedded; a listen comparison measured RMS per segment (within ~5%,
  no clearly audible loss) and the full probe suite was re-run.
- **Result:** file 4,504,884 → 3,894,124 bytes (-13.5%); probes 66/66
  (gate) + 42/42 (regression) + 38/38 (menu music) + 13/13 (service
  worker), 0 page errors.
- **What was fixed manually:** the re-encode, the quality comparison,
  the probe updates for the new size, and the push — all direct.

## Honest separation

| Part | Who / what | Evidence |
|---|---|---|
| Game code v1–v7.3 | Claude, from the author's design spec | Early commits |
| Game code v7.4–rev13 | Junie | `.junie/briefs/`, `.junie/*.log`, `.junie/verify/` |
| Game code rev14–rev186 + card rev117–rev140 | Built directly (Max/Muse), quota out; Claude spectacle rev113–rev114 briefed + verified before merge | Commits on `main`, probe files in `tests/` |
| Review / assessment after v7.4 | Claude (never edits game code) | Review docs in the workspace; the fix plan that drove rev28 |
| Independent verification (all versions) | Max, headless Chromium + Playwright | `tests/probe-*.mjs`, `TESTING.md` |
| Decisions, briefs, finger playtests | ilham (solo builder, phone only) | Playtest record in `docs/playtest/PLAYTEST.md` |
| Hosting | GitHub Pages | Live link, md5 checks |
| Licences | JetBrains All Products Pack + AI Ultimate, redeemed 1 Dec 2026, expire ~1 Feb 2027 | Devpost redemption; Junie runs under the licence |
| JetBrains Air | Not used | — |
| WebStorm | Used from rev129 for inspection, refactor fixes and verification | `.idea/` project files, rev129 inspection-fix commit, README Built-with section |

## Epilogue — rev128–rev186

Junie's quota never recovered during this stretch, so rev128–rev186 were
built directly by Muse with Claude review/polish and ilham's solo
playtests as the gate — the same honest separation as rev14–rev127, with
no Junie claim after rev13. The JetBrains IDE evidence for this stretch
is WebStorm: opened on the rev128 code, its inspection findings fixed as
rev129, and the `.idea/` project committed. The rev178–rev185 preview
chain landed together in rev185; rev186 only fixes MORE/MENU glyphs,
desktop title spacing and the inline SVG favicon, with gameplay
unchanged (index md5 `8c7b31cbe6cfe4c603148fdded753617`, meta
`9.4.3-rev186`, cache rev186, card rev140 unchanged).

## Epilogue — rev187–rev190

Junie's quota never recovered during this stretch either, so no Junie
claim is made after rev13. The honest split for the live line is:
Bash.tv's AI bot for Ilham's rev189b–rev189f polish, Muse direct
for the rev189g inspection/fixes that went live and for rev190,
Ilham's solo playtest verdict still open. WebStorm evidence remains
the rev129 inspection stretch; it is not claimed as the builder for
rev189g/rev190.

## Setup problems worth recording

- **TLS trust (30 Nov):** Junie would not start even with valid
  licences. The VM's egress proxy re-signs TLS with its own certificate
  authority and Junie's bundled Java runtime did not trust it. Fix:
  extract the proxy CA from the system bundle and import it into
  Junie's own `cacerts` keystore. A network permission also had to be
  flipped on the web settings page (it does not exist in the Android
  app). The CA rotates on every runtime restart, so the import has to
  be redone each time (latest fingerprint on file: FA:51, 6 Dec 2026).
- **Quota (5 Dec):** the Junie run died at ~28 s with "Insufficient
  account balance. All tokens in your account have been spent." / HTTP
  477. Authentication and the CA were fine (re-probed 6 Dec: auth OK,
  quota still out). A new token would not help — the quota is
  account-level. If the quota recovers, future game work returns to
  Junie; until then it is direct, with the owner's approval.
- **Runtime restarts:** the VM restarts killed Junie mid-run twice
  (v7.8, v8.4) with no final report. The work survived on disk both
  times and was verified independently before shipping. Files persist;
  agents don't.
