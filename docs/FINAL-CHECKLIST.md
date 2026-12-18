# HYPE CALL — Final checklist before submit (fix-plan §8)

> **Update 18 December 2026 — rev189g live:** game **v9.4.4 rev189g** (index md5 `3159fcde0b50b852aa719cd279097fa6`, version meta `9.4.4-rev189g`, service-worker cache rev189g) + coach card rev140 unchanged. Basis: Ilham's rev188 polished through rev189b–rev189f with the AI bot inside Bash.tv (doodle crowd, splash FOXY, glowing/smooth notes), then rev189g inspection/fixes with Muse outside Bash.tv (FOXY sad → point → motivating wave pose locked on CPU loss, portrait arena-poster/QR layout, landscape tutorial placement). Gameplay/BPM/scoring/storage unchanged from rev189f. Verified headless: fresh FOXY-lock harness 24 assertions pass, 0 page errors. Honest limits: headless/solo playtest only; physical Infinix lag, real QR camera scan, two-phone hotspot, booth monitor and physical gamepad still unproven. Screenshots/video links below may still show rev185/rev186 until the rev189g recut is uploaded.

> **Status banner (17 December 2026): rev186 current, checklist below
> historical / superseded.** Current live build is game v9.4.3 rev186
> (index md5 `8c7b31cbe6cfe4c603148fdded753617`, meta `9.4.3-rev186`,
> cache rev186) + coach card rev140. Public trailer:
> https://youtu.be/l-hS79gTZqk — public AI Workflow Story:
> https://youtu.be/EWWdNfMzo7U. The rev28/rev127 checklist and video
> notes below are kept as history and no longer describe the current
> submission state.

Target: everything done ≥3 days before the submit deadline **13 Jan 2027
02:00 WIB**. Judging 28 Jan–4 Feb 2027, winners 9 Feb 2027 03:00 WIB.

> Historical status update 12 December 2026 (superseded by the rev186
> banner above): game **rev127** + coach card **rev125** were live then.
> Current public videos are the trailer and AI Workflow Story linked in
> the banner. The rev28 checklist below is the historical record; the
> Devpost submission can be edited until the deadline.

## Done (rev28, 7 Dec 2026)

- [x] **§1 Release gate rev27:** full suite PASS — probe-rev27 66/66,
  rev19 regression 42/42, 0 browser errors; all 25 themes map to valid
  song indices; EASY/NORMAL roll the current theme's group; HARD + sudden
  death play the original pattern; listen test (10 songs, RMS 0.0922–
  0.0945, lead/rhythm 0.240); beat sync fair on all 10 songs.
- [x] **§2.1 Reduced motion:** the toggle + full gating already existed
  in rev27 (manual toggle in pause/settings, saved to localStorage,
  33 gating sites). **Flash rate MEASURED: PASS** — max 1 bright flash in
  any rolling 1-second window in every scene (attract idle 1, attract
  demo 1, full match 1, win screen 0; target ≤3/sec). 1 flash event in
  80.4 s of match play. Script `tests/gate-flash-rev27.mjs`, 0 browser
  errors. Auto-on via `prefers-reduced-motion` NOT added — it contradicts
  ilham's recorded decision of 4 Dec 21:46 (default OFF, OS setting not
  followed). Flagged for ilham to decide.
- [x] **§2.2 First-30-seconds clarity:** hint screen (new state `hint`,
  skippable, auto-advances after 10 s, `hc_hint_seen` flag) + rotating
  how-to captions on attract (4 lines, every 3.5 s). Probe 7/7 PASS.
- [x] **§2.3 Song renames:** 5 songs renamed to esports names (Practice
  Room, Warmup Rush, Lobby Loop, Clutch Time, After Party); index order
  unchanged; all references updated (game + docs). Rival-game name = 0
  everywhere.
- [x] **§2.4 Balance verification (measure only):** 1,200 CPU-vs-CPU
  matches (4,962 rounds) — rhythm 80.2% vs CALL 64.7% pooled; no numbers
  changed. Pooled rhythm just clears the >80% bar; per difficulty only
  HARD strictly passes (EASY 77.2%, NORMAL 79.4%). Reported, not
  rebalanced.
- [x] **§2.6 File size:** menu track re-encoded mono 64 kbps → mono
  32 kbps (917,673 → 458,937 bytes, ≤500 KB target met); file 4,504,884 →
  3,894,124 bytes (-13.5%); listen comparison RMS within ~5%, no clearly
  audible loss; probes re-run green.
- [x] **§2.7 Service worker + QR card:** `card.html` cached (cache-first,
  `ignoreSearch`); end screen now says "NEEDS INTERNET ON YOUR PHONE"
  under the QR; probe 13/13 PASS (offline card with a different query
  string served from cache).
- [x] **Stale cleanup (ilham's extra):** 3 dead functions deleted
  (`bpop`, `streakGet`, `dBubble`); old song names updated in all docs.
- [x] **§3 Repo + README + CREDITS:** minimal structure — original menu
  track in `assets/audio/` + `tools/embed-menu-track.mjs`; test suite in
  `tests/` with `tests/README.md`; README rewritten to the 9 required
  items; `CREDITS.md` (Chip Tune Beat CC0 + Press Start 2P OFL + self-made
  assets). Full `/src` split NOT done (risky near deadline — minimal
  version, as the plan allows).
- [x] **§4 JetBrains workflow:** `docs/JETBRAINS_WORKFLOW.md` (honest
  timeline + 5 concrete examples + tool separation); the write-up line
  "from v7.4 onward, all implementation went through Junie" rephrased to
  "from v7.4 through rev13" (the rev14–rev29 direct-build exception is
  disclosed next to it).
- [x] **§5 Devpost write-up:** REVISI 14, organized by the 5 official
  criteria (20% each); Impact uses design targets, clearly labeled as
  targets — no real playtest data yet.
- [x] **§7 Playtest sheet:** `PLAYTEST-SHEET.md` prepared (what to
  record, 20 rows, targets). The playtest itself is ilham's job.
- [x] **§2.4 Rebalance (rev29):** CALL bonus +200 → +400 hype (ilham
  approved 7 Dec); 1,200 CPU-vs-CPU matches (5.024 round): rhythm 75,9%
  vs CALL 73,3%, balanced (head-to-head 51,8 vs 48,2); probe 66/66,
  flash PASS.
- [x] **Live = repo:** index.html + sw.js md5-matched on
  raw.githubusercontent.com and on https://ilhambuilds.github.io/hype-call/
  after every push. Remote HEAD: `7f398698` (rev29).
- [x] **No Riot / other-org names or assets** in the game, repo or
  submission materials (grep-verified; rival-game name = 0).
- [x] **No secrets/keys** in the repo (single HTML file + docs; no
  credentials committed).

## Open / for ilham

- [x] **§2.1 Auto-on conflict — RESOLVED:** ilham confirmed 7 Dec:
  default OFF, manual toggle only (his 4 Dec decision stands). Flash
  rate measured PASS (max 1/sec), so default-off is not a safety issue.
- [ ] **§2.5 Peak-moment song variety:** HARD + sudden death still play
  the original pattern only. Needs ilham to choose the 2 songs — do not
  guess.
- [x] **§6 Demo video:** DONE 11 Dec 2026 (historical rev116 trailer);
  current public trailer: https://youtu.be/l-hS79gTZqk ; current public
  AI Workflow Story: https://youtu.be/EWWdNfMzo7U
- [x] **§7 Validation (solo, no stranger playtest):** builder two-thumb
  playtests plus automated audits — 1,200 simulated matches and the
  rev124 multi-touch stress audit (144/144, `VERIFICATION.md`). No
  stranger/booth playtest is claimed; Impact numbers stay labelled
  design targets.
- [x] **Ilham's finger playtest** of live rev124 on his phone
  (11 Dec 2026 — QUICK DUEL, CSV export, end-screen CONTINUE/REMATCH).
- [x] **Devpost submit:** submitted 11 Dec 2026 —
  https://devpost.com/software/hype-call (Category 3, AI Workflow bonus),
  editable until the deadline **13 Jan 2027 02:00 WIB**.

## Not done on purpose

- **§3.1 full `/src` split:** skipped (risky near deadline); minimal
  version done instead, as the plan allows.
- **Practice / Blitz / Survival / Daily modes:** cancelled by ilham
  (6 Dec) — not built, not revived. (The "daily board" leaderboard is a
  separate live feature, not a mode.)
