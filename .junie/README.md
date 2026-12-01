# .junie — Build Evidence (JetBrains Junie)

This folder is the evidence for how HYPE CALL was built with JetBrains
Junie (AI coding agent, under the All Products Pack + AI Ultimate licences
redeemed 1 December 2026). It is committed deliberately: the hackathon
encourages committing `.junie` folders as supporting evidence, and the
"Technological Implementation" criterion is judged on how thoroughly and
skillfully JetBrains tools were used — not on a badge in the game.

## The workflow (every version since v7.4)

1. **Ilham decides** what to build. A written brief decides the rest.
2. **Junie builds** from the brief (one fresh one-time token per run,
   read from stdin, never stored).
3. **Junie verifies** its own build in a real browser (lifecycle, audio,
   CPU accuracy bands, screenshots).
4. **Max verifies independently** — same checks, plus a real-phone
   playtest by Ilham. Nothing ships on a fail.
5. **Max pushes** only on LOLOS. Ilham finger-playtests on his phone;
   his word is the gate.

## What's in here

- `briefs/` — the written brief for each Junie version (v7.4, v7.5,
  v7.8, v7.9, v8.0, v8.2, v8.3, v8.4, v8.5) plus the v8.5 build report.
  Each brief is the exact instruction Junie received: what to build,
  what not to touch, and what "done" means.
- `verify/` — the verification scripts Junie ran (and Max re-ran):
  full-match lifecycle checks, CPU accuracy bands, performance
  probes, and the v8.5 paired A/B verification against v8.4.
- `screenshots/` — v8.5 attract + initials screens at 390px portrait
  (phone size), proving the two portrait layout bugs were fixed.

## Honest scope

- Junie built v7.4–v8.5. The early builds (v1–v7.3) were written with
  Claude from the author's design spec.
- v8.6 (light esports branding: 15 new scenario cards, CLOUD9 default
  theme, booth theme cycling) was built by Claude, not Junie — see
  `AI_SHOWCASE.md` for the full story, told as a comic.
- No Junie session tokens or credentials are stored anywhere in this
  repo, or in this folder.
