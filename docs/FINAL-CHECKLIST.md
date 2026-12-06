# HYPE CALL — Final checklist before submit (fix-plan §8)

Target: everything done ≥3 days before the submit deadline **13 Jan 2027
02:00 WIB**. Judging 27 Jan–3 Feb 2027, winners ~8 Feb 2027.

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
  "from v7.4 through rev13" (the rev14–rev28 direct-build exception is
  disclosed next to it).
- [x] **§5 Devpost write-up:** REVISI 13, organized by the 5 official
  criteria (20% each); Impact uses design targets, clearly labeled as
  targets — no real playtest data yet.
- [x] **§7 Playtest sheet:** `PLAYTEST-SHEET.md` prepared (what to
  record, 20 rows, targets). The playtest itself is ilham's job.
- [x] **Live = repo:** index.html + sw.js md5-matched on
  raw.githubusercontent.com and on https://ilhambuilds.github.io/hype-call/
  after every push. Remote HEAD: `b2903883` (rev28).
- [x] **No Riot / other-org names or assets** in the game, repo or
  submission materials (grep-verified; rival-game name = 0).
- [x] **No secrets/keys** in the repo (single HTML file + docs; no
  credentials committed).

## Open / for ilham

- [ ] **§2.1 Auto-on conflict:** the plan asks for auto-on via
  `prefers-reduced-motion`; ilham decided 4 Dec 21:46 that the OS setting
  is NOT followed (manual toggle only). Flash rate is measured PASS
  (max 1/sec), so default-off is not a safety issue — but the conflict
  still needs ilham's call.
- [ ] **§2.5 Peak-moment song variety:** HARD + sudden death still play
  the original pattern only. Needs ilham to choose the 2 songs — do not
  guess.
- [ ] **§6 Demo video (≤3 min):** DEFERRED — trailer v5.3 retake is gated
  on the FINAL game + ilham's finger playtest. Shot plan is in the fix
  plan §6 (0:00–0:15 hook into a duel; 0:15–1:15 one full duel; 1:15–2:00
  booth loop; 2:00–2:40 JetBrains evidence; 2:40–3:00 problem + audience).
  [VIDEO LINK] in the write-up is still TBD.
- [ ] **§7 Playtest (10–20 strangers):** ilham's job — sheet is ready
  (`PLAYTEST-SHEET.md`). Results replace the Impact design targets in the
  write-up with real numbers.
- [ ] **Ilham's finger playtest** of live rev28 on his phone (the gate
  for the trailer retake).
- [ ] **Devpost submit:** draft 1333749 (only the demo video field is
  filled — trailer v5.2). Swap in the v5.3 link when the retake is
  uploaded, paste write-up REVISI 13, submit by **13 Jan 2027 02:00 WIB**
  (target ≤10 Jan).

## Not done on purpose

- **§3.1 full `/src` split:** skipped (risky near deadline); minimal
  version done instead, as the plan allows.
- **§2.4 rebalance:** not done — measurement only, per the plan. If the
  >80% rhythm dominance is judged a problem, it needs ilham's approval
  first.
- **Practice / Blitz / Survival / Daily modes:** cancelled by ilham
  (6 Dec) — not built, not revived. (The "daily board" leaderboard is a
  separate live feature, not a mode.)
