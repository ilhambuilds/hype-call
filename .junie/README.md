# .junie — Build Evidence (JetBrains Junie)

HYPE CALL was built solo by Ilham (one human). This folder is the
evidence for how it was built with JetBrains Junie (AI coding agent,
under the All Products Pack + AI Ultimate licences redeemed
1 December 2026). It is committed deliberately: the hackathon
encourages committing `.junie` folders as supporting evidence, and the
"Technological Implementation" criterion is judged on how thoroughly and
skillfully JetBrains tools were used — not on a badge in the game.

## The workflow (Junie versions v7.4–rev13)

Three AIs, three roles — no human team. **Junie** (JetBrains' coding
agent) built from written briefs. **Claude** (Anthropic) wrote the early
builds (v1–v7.3) and reviewed and polished afterwards. **Muse** is
Ilham's agent AI; during this workflow it ran under the persona name
"Max" (since renamed "Joyyi", still on Muse Spark 1.3), so "Max" in the
briefs and logs below is that same AI agent — the
independent verifier and, after Junie's quota ran out, the builder — not
a teammate.

1. **Ilham decides** what to build. A written brief decides the rest.
2. **Junie builds** from the brief (token supplied per run, never stored
   in the repo).
3. **Junie verifies** its own build in a real browser (lifecycle, audio,
   CPU accuracy bands, screenshots).
4. **Muse (Max) verifies independently** — same checks, plus a
   real-phone playtest by Ilham. Nothing ships on a fail.
5. **Muse (Max) pushes** only on LOLOS. Ilham finger-playtests on his
   phone; his word is the gate.

Eight of those Junie versions (v7.4–v8.4) were built in a single day,
1 December 2026.

## What's in here

- `briefs/` — 17 written briefs + 3 build reports (20 files): v7.4, v7.5,
  v7.8, v7.9, v8.0, v8.2, v8.3, v8.4, v8.5, v8.9, v8.9.1, plus the FOXY
  briefs (`foxy-voice-pb1`, `foxy-talk`, `foxy-anim`, `foxy-puppet-rig`,
  `foxy-splash-merge`, `foxy-doodle-low`) and the build reports
  (`v8.5-REPORT.md`, `v8.9-REPORT.md`, `v8.9.1-REPORT.md`).
  Each brief is the exact instruction Junie received: what to build,
  what not to touch, and what "done" means.
- `verify/` — the verification scripts Junie ran (and Muse re-ran):
  full-match lifecycle checks, CPU accuracy bands, performance
  probes, and the v8.5 paired A/B verification against v8.4.
- `screenshots/` — v8.5 attract + initials screens at 390px portrait
  (phone size), proving the two portrait layout bugs were fixed.

## Honest scope

- Junie built v7.4–rev13: v7.4–v8.5, v8.9–v8.9.1, the FOXY voice and
  animation work, and v9.0–rev13 (attract mode, KOTH hardening, FOXY
  lines 13–27 — no separate brief file survives for v9.0–rev13; the work
  is in the commits). The early builds (v1–v7.3) were written with
  Claude from Ilham's design spec.
- v8.6 (light esports branding: 15 new scenario cards, CLOUD9 default
  theme, booth theme cycling) was built by Claude, not Junie — see
  `AI_SHOWCASE.md` for the full story, told as a comic.
- After rev13 Junie built nothing: its quota ran out on 5 December 2026
  (~22:44 WIB, "Insufficient account balance") and has stayed out.
  Rev14–rev28 and rev29–rev118 — including the live game rev116 and the
  rev118 coach card, built on a
  Claude v10 base file (6,103 lines) with 4,048 lines of dead code
  removed (rev110), audit fixes and device-adaptive effects (rev112),
  the arena spectacle layer (rev113–rev114, built by Claude from a
  written brief and verified independently before merging) and the KOTH
  CPU-difficulty lock (rev115), the clearer HOW TO PLAY screen
  (rev116) and the coach-card redesign (rev117–rev118) — were built directly
  by Muse (Ilham's
  agent AI), with Claude reviewing and polishing the code. In one line: "Built with Claude and
  JetBrains Junie — and finished with my agent AI, Muse."
- No Junie session tokens or credentials are stored anywhere in this
  repo, or in this folder.
