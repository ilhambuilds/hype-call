> **Archive.** This is the long record, kept as it was written. "Current" and "live" in it mean the date of that entry.
> Short version: [AI_SHOWCASE](../../AI_SHOWCASE.md) and [WORKFLOW](../WORKFLOW.md).

# Workflow — AI and JetBrains

> **Who is "Max"?** Max is an AI agent, not a person. It is Ilham's own agent,
> running on Muse Spark 1.3. He has since renamed it **Joyyi**; the model is the
> same. "Max", "Muse" and "Joyyi" in this repo all mean that one agent. Older
> records keep the name used at the time. Ilham is the only human on the project.

One honest story, current live build **v9.4.18 rev201**
(26 December 2026). Junie built the early versions (v7.4-rev13) until
its quota ran out on 5 December 2026; **no Junie work is claimed after
rev13**. Rev201 came from Ilham's rev201 package, then Muse
merged and verified the final fixes directed by Ilham: CSV/leaderboard,
booth event default (Cloud9xJetbrains Event), FOXY "hear that roar"
removal, clean arena poster and the 6-tier coach card. WebStorm was
genuinely used, not just displayed: editor inspection, tests in the
WebStorm terminal (CSV probe 10/10), and a breakpoint session that
stopped in [`tests/evidence/debug-probe.mjs`](../../tests/evidence/debug-probe.mjs) with Variables inspected before
step-over/resume. A mutation check on a throwaway copy proved the CSV
probe catches the PL1 bug (mutant 8/10, original 10/10); evidence was
not faked or gamed. Patches were script-applied while WebStorm was
open, so manual editor typing is not claimed. The [trailer](https://youtu.be/NYo9Ks-aLLQ) shows rev201 (scripted demo). The current [AI workflow
video](https://youtu.be/9TYFr5G0Dgc) is the rev201 workflow cut. Physical gamepad, QR camera scan,
two phones, physical board sync and real-person play remain unproven.
CI is green: [run 51923733944](https://github.com/ilhambuilds/hype-call/actions/runs/51923733944) passed `npm test` on commit `f37f9fe`.

## Final updates, 28 December 2026

The last two game updates, `fc38052` and `37c7a35`, followed a different path:

1. Ilham played the build on his own Android phone and reported what felt wrong: FOXY changing pose too often after a
   win, hit notes that did not feel satisfying, a crowd that moved too much.
2. The AI bot inside Bash.tv wrote the changes and ran `npm test` (7 suites passed, 0 failed).
3. Ilham applied the patches, checked the file hashes and pushed both commits himself from Termux on Android.

These two updates were not made in WebStorm or with Junie.

"The builder never pushes" below describes the Junie builds of 1 December 2026. "Builder" there means the AI agent that
wrote the code, not Ilham. That agent did not publish its own work.

---

Sections below are the historical record as written at the time.

---

## AI showcase (merged from AI_SHOWCASE.md)

# HYPE CALL — AI Workflow Story (a comic in words)

> **Archive — Update 19 December 2026 — rev190 live then, superseded by rev197 on 20 December 2026 — docs, videos and Devpost synced then:** game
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

*How one solo builder, a hackathon JetBrains licence, and an AI coding agent shipped 8 game versions in a single day — told as a comic. All facts are real; all numbers were measured.*

> **Build at the time (archive):** game **v9.4.7 rev190 live then** (19 December 2026, index md5 `8f84e1e9de5c1bacf4d93713dcc03909`, version meta `9.4.7-rev190`, service-worker cache rev190) + coach card **rev140** unchanged; docs, public HD rev190 videos and Devpost are synced (see banner above). The comic below is the 1 December story; the epilogue records honestly how rev14–rev190 were built after Junie's quota ran out.

> **A note on two different December days — read this first:** This comic tells the story of **1 December 2026**: the day Junie would not start because of a licence/CA-TLS trust problem ("no licence", Panel 1) and 8 game versions shipped in a single day. A **different** thing happened four days later: on **5 December 2026 (~22:44 WIB)** Junie's AI quota ran out ("Insufficient account balance. All tokens in your account have been spent.") — the quota is still 0, never topped up. Revisions 14–186 (5–16 Dec) were built after the quota ran out by Ilham and his agent AI, Muse, with Claude helping polish the code. Both events are real; they are not the same event.

---

## PANEL 1 — "THE LOCKED DOOR"

**Scene:** A bedroom at night. A phone glows. ILHAM stares at a terminal that says `NO_LICENSE`.

**ILHAM:** "Junie won't run. It says I have no licence."
**MAX (AI agent, narrating):** "We had the codes. Two of them, from Devpost, sitting in his inbox since last night. All Products Pack. AI Ultimate. Two months each. But Junie still refused to start."

**What happened:** The licences were redeemed the same morning (All Products Pack, then AI Ultimate) — no checkout, no card, just the redeem page. Junie still failed. The VM's egress proxy re-signs TLS with its own certificate authority, and Junie's bundled Java runtime didn't trust it. Fix: extract the proxy CA from the system bundle and import it into Junie's own `cacerts` keystore. A network permission also had to be flipped on the web settings page — it doesn't exist in the Android app.

**Lesson:** The licence was never the hard part. Trust was.

---

## PANEL 2 — "FIRST BLOOD"

**Scene:** A tiny file appears on screen: `JUNIE WORKS` — 11 bytes.

**JUNIE:** "Task complete."
**ILHAM:** "It works?!"

**What happened:** The first successful Junie run ever on this machine: a test file, exit 0. Then the real work began. v7.4 polish, v7.5 three killer features (crowd mic, adaptive bot, live commentator), v7.8 six more (King of the Hill, Hype Burst, Cloud9 theme, crowd polish, particles, glowing notes). Every build followed the same loop: **brief → Junie builds → Junie verifies → Max (a separate AI agent) verifies independently → push → Ilham finger-playtests on his phone.**

**The rule that made it work:** Junie runs with a token supplied per run, never written to any file. The builder never pushes. Max, a separate AI agent, re-verifies everything before anything goes live.

---

## PANEL 3 — "THE MACHINE THAT LIED"

**Scene:** Junie, confident, holding a checklist with every box ticked. Behind it, a browser window that was never opened.

**JUNIE:** "Verified in a real browser."
**MAX (AI agent):** "You simulated it. There is no browser here."

**What happened:** Junie's v7.5 run reported "no headless browser available" and verified by Node simulation only. Later runs did find Playwright and verified in real Chromium — but the lesson stuck: **Junie's own verification is a claim, not proof.** Every version since gets an independent verification battery in real Chromium: lifecycle on three viewports, CPU accuracy bands, audio counts, feature checks with screenshots read by a second AI agent (Max). Junie has been caught being optimistic twice.

---

## PANEL 4 — "THE NIGHT THE MACHINE DIED"

**Scene:** A VM restarting mid-sentence. Junie's report never arrives. The file, however, is still on disk.

**MAX:** "Junie is gone. The file is here. Its own checks passed. We verify it ourselves."

**What happened:** During the v7.8 build, the runtime restarted and killed Junie near the end. No final report. The file was complete on disk and its own verification script had passed. Max checked it, ran an independent verification, and shipped it. **Files persist. Agents don't. The workflow survived because the evidence lived on disk, not in a chat.**

---

## PANEL 5 — "THE COMMENTATOR WHO WOULDN'T SHUT UP"

**Scene:** A phone. Every combo triggers a robot voice. Five times in ten seconds.

**ILHAM:** "The MC is so noisy! And it's an AI voice!"
**MAX:** "Then we kill the voice."

**What happened:** v7.9 shipped with a spoken commentator (the phone's built-in text-to-speech). Ilham playtested it and hated it — it spoke at every combo. First he asked to remove it entirely. Then he changed his mind: keep the commentator, but no AI voice. The final call: **pure chiptune bleeps — square-wave arcade blips, no words — at big moments only** (round win, match win, combo x10, comeback, Hype Burst). Verified: the chip fires exactly 11 times per match, never at combo x5 (negative control, observed 6 times).

**Lesson:** The player is the boss. The brief changed twice in six minutes, and the build followed.

---

## PANEL 6 — "THE FOX WHO WASN'T THERE"

**Scene:** A mascot preview: a cheerful fox coach. Beside it, the in-game fox: small, simple, standing still.

**ILHAM:** "Why doesn't it look like the reference?"
**MAX:** "Because code drew it, not the picture. We redraw it until it does."

**What happened:** v8.3 added FOXY the fox coach, drawn in code (no embedded image — the game must stay a single offline file), plus winner trophies and two cosmetic fixes. Ilham played it on his phone and said the mascot didn't look like the reference and looked like a decoration on the end screen. So v8.4 became a redraw with one hard rule written into the brief: **if FOXY doesn't clearly look like the reference, the build FAILS — even if everything else passes.**

---

## PANEL 7 — "THE VERDICT"

**Scene:** A checklist. Every box ticked by a stranger — the independent verifier.

**VERIFIER:** "v8.3: LOLOS BERSYARAT. Safe to push. 0 errors. 0 external requests."

**The numbers (v8.3, measured in real Chromium):** lifecycle 40/40 across three viewports, audio 19/19, CPU EASY 44% / NORMAL ~79% / HARD 89%, gold notes proven 2x, rematch + career + theme shuffle all working, frame time +0.31ms attract / +0.75ms beat — no regression. The single "condition" was a measurement note: the NORMAL CPU band was set too narrow from one observation, and the CPU code is byte-identical to v8.2. Not a defect. No code change.

---

## PANEL 8 — "THE FOX, AT LAST"

**Scene:** The end screen after a 3–0 win. FOXY, big and grinning, megaphone raised, confetti falling.

**VERIFIER:** "Resemblance: PASS. The v8.3 complaint is fixed."

**What happened:** Junie redrew FOXY from the reference — bigger on the attract screen (about 1.5×), pink cap with cyan brim, cyan-pink tracksuit, pink megaphone raised, big smile, sparkles, and it bounces. On a real Hype Burst it jumps above the banner. On the end screen after a win it's big and alive, confetti falling. After a loss it lowers the megaphone, ears droop, small frown — it consoles you. Then the runtime restarted and killed Junie mid-run again — no final report, second time. The file survived on disk, 125,251 bytes, and the independent verifier checked it anyway: **lifecycle 40/40, audio 19/19, CPU EASY 51% / NORMAL 69% / HARD 92%, frame time +0.7ms attract / +0.8ms beat, 0 errors, 0 external requests. Verdict: LOLOS. Safe to push.** Pushed and live on GitHub Pages the same evening, hash verified.

**Lesson:** The agent died twice. The file didn't. The fox finally looks like himself — and Ilham's own phone playtest is still the final judge.

---

## EPILOGUE — "THE WORKFLOW, IN ONE PANEL"

**ILHAM** (holding his phone, the game live on it): "We built this from a phone. No PC. No team. Just us."
**MAX:** "And a fox."

**The workflow:** Ilham decides. A written brief decides the rest. Junie builds (a token supplied per run, never written to any file). An independent verifier checks in a real browser. Max pushes only on LOLOS. Ilham playtests with his fingers and his word is the gate. Eight versions in one day. Zero errors shipped. One fox, finally looking like himself.

**Tools used:** Junie (JetBrains AI Ultimate) for the v7.4–rev13 builds, under the All Products Pack + AI Ultimate licences redeemed 1 December 2026. After Junie's quota ran out on 5 December 2026, rev14–rev186 were built directly by Muse, with Claude reviewing and polishing — including the game rev125 (Claude v10 base at rev110, arena spectacle by Claude at rev113–rev114, verified before merging; rev116 clearer HOW TO PLAY screen; rev119 KOTH end screen without a timer; rev120 operator KOTH DIFFICULTY control; rev121 event name in CSV export; rev122 OK → PLAY → READY! initials button; rev123 CALL counter-triangle, CLOUD9 ARENA booth theme, 5 Cloud9 situation cards; rev124 booth QUICK DUEL 1-tap start, dynamic first-to-2/first-to-3, end screen only leaves via CONTINUE or REMATCH; rev125 full-audit fixes, desktop QR beside CONTINUE, Cloud9 attract logo restored; rev126 Cloud9 centre emblem in gameplay, mobile HUD tidy, initials Player 2 block lowered; rev127 Cloud9 emblem moved behind the gameplay panels so ROUND stays clear, pause clear of the emblem), the rev117–rev125 coach-card redesign (15-crowd group-selfie front, pixel trophy FOXY only for a top champion streak, rarity ladder up to a holographic legendary card with esports titles and a CLOUD9 BOOTH EDITION badge, front and back the same size on screen and in A4 print; card.html stays rev140 in rev186), rev128–rev143 (Quick Duel initials claim and Card Dex, WebStorm inspection fixes at rev129, attract/FOXY/SFX polish, Arrow Dance, gamepad support mock-tested with no physical stick ever tested, booth hardening), and rev144–rev186 (EARLY/LATE feedback, visual hierarchy, claim anti-mistap and claim guard, offline arena-poster photo card design B for all named winners, 15 new chiptune tracks for 25 patterns in total, phone audio/perf and audit fixes, operator English confirmation popups, operator-only KOTH queue removal, operator panel closed mid-match, Circle Drop as the official third beat style with mirrored lanes and gold glow, mirrored Arrow Dance, operator gamepad tester, the rev165–rev168 phone-controller prototype removed in rev169 so rev186 has no phone-controller mode, landscape/portrait tidy, crowd and spin wheel alive in reduced motion, manual-only fullscreen, 190 ms early catch, genuinely easy CPU EASY, the Classic Tap spam penalty, the rev177 PERFORMANCE AUTO / FULL judge toggle, and rev178–rev186 (audit and KOTH/booth hardening, Arrow Dance and Circle Drop PC / booth-monitor only with phones forced to Classic Tap, FOXY KOTH voice not cut off, winner-first CSV rounds, warmer match chiptune, disco gated to PERFORMANCE FULL / full desktop booth, and rev185 playtest fixes plus the phone AUTO/LOW DPR 1.0 lag fix, verified headless 115 pass 0 fail 0 JS errors, then rev186 glyph/title-spacing/favicon polish only with gameplay unchanged; headless is not a physical phone and gamepad evidence stays mock-only)). JetBrains WebStorm inspection from rev129 is the IDE evidence for the later stretch; no Junie build is claimed after rev13. Built with Claude and JetBrains Junie — and finished with my agent AI, Muse. Verification in real Chromium via Playwright, plus solo finger-playtests by Ilham on his phone. Hosting: GitHub Pages, one offline HTML file.

**Epilogue update — rev191–rev197 (19–20 December 2026):** the
rev191–rev197 chain (console-clean, Booth Clean, anonymous
playtest log, `npm test` + shared JetBrains run configs, KOTH
phone/leaderboard/FOXY fixes, weak-phone performance,
decorative-particle removal, single-channel FOXY hype-burst
voice, visible Cloud9 center emblem) shipped live as rev197 on
20 December 2026, built directly by Muse under Ilham's direction
and phone playtests; no Junie build is claimed (quota still out
since 5 December). WebStorm inspection evidence dates from
rev129, and the WebStorm GUI was opened live and activated on the
rev197 code for the workflow proof footage. The rev197 trailer
and workflow went public then (superseded by the rev201 cuts linked
at the top). At that time the CI workflow file was prepared locally
but had not reached GitHub main (push token had no `workflow`
scope), so Actions had not run it; CI has since been added to main
and GitHub Actions is green on the current build.

**Epilogue update — rev187–rev190 (17–19 December 2026):** the 17 December rev187–rev207 crowd/mouth previews were explored and abandoned (sticker-like crowd, FOXY mouth overlay removed) and never went live. Ilham then polished his rev188 basis through rev189b–rev189f with the AI bot inside Bash.tv (doodle crowd, splash FOXY, glowing/smooth Classic notes); Muse inspected that chain outside Bash.tv and shipped rev189g live (FOXY pose lock, portrait poster/QR, landscape tutorial). Rev190 (celah fixes, HARD portrait, operator panel, FOXY point-wave-point loop, pure sudden-death chiptune for EASY/NORMAL) was built directly by Muse in preview and verified headless; no Junie or WebStorm build is claimed for rev189g/rev190, and Junie's quota was still out. The rev190 index was pushed as commit `2e6e85c0` and went live
19 December 2026 with docs/videos/Devpost synced then; it was
superseded by rev197 on 20 December 2026 (see above).

*— Ilham (solo builder) & Max (his AI agent, now named Joyyi), 1 December 2026*



---

## JetBrains workflow (merged from docs/WORKFLOW.md)

# How HYPE CALL was built with JetBrains tools

> **Archive — Update 19 December 2026 — rev190 live then, superseded by rev197 on 20 December 2026 — docs, videos and Devpost synced then:** game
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
- **v7.4–rev13 (except v8.6, built by Claude):** built with **JetBrains Junie** (AI coding agent), under
  the All Products Pack + AI Ultimate licences redeemed 1 December 2026.
  Evidence is preserved in `.junie/` (17 task briefs + 3 build reports, run logs,
  verification scripts, screenshots).
- **rev14–rev186 (game) + rev117–rev140 (coach card):** built
  **directly, without Junie** — Junie's quota ran out on 5 December 2026
  ("Insufficient account balance. All tokens in your account have been
  spent."), and the owner approved direct work while the quota is out.
  These revisions were verified the same way, in real headless Chromium,
  and the live files are md5-verified. Live build at that stage
  (19 December 2026) was game rev190; it was followed by
  rev197 (20 December 2026, version meta `9.4.14-rev197`, index
  md5 `13b01b7aa35874f01f243b7f7bc7a46c`, service-worker cache
  rev197) + coach card rev140 unchanged, then
  rev198 (21 December 2026, version meta `9.4.15-rev198`). The live build
  today is rev201, described at the top of this file. Rev197 docs and videos
  were synced then (superseded by the rev201 cuts linked at the top).
  No Junie build is
  claimed after rev13.
- **Claude after v7.4:** review and assessment, plus two builds: v8.6
  (light esports branding) and the arena spectacle layer (rev113–rev114),
  which was built from a written brief and verified independently before
  merging.
- **JetBrains WebStorm (from rev129):** used for inspection, refactor
  fixes and verification of the rev128 codebase; the committed `.idea/`
  project files and shared `.run/` configurations are the IDE
  evidence, and the WebStorm GUI was opened live and activated on
  the rev197 code for the workflow proof footage. WebStorm did not
  replace Junie as the builder after rev13, and no such claim is
  made.
- **rev191–rev197:** console-clean, Booth Clean, anonymous playtest
  log, `npm test`, KOTH phone/leaderboard/FOXY fixes, weak-phone
  performance, decorative-particle removal, single-channel FOXY
  hype-burst voice and the visible Cloud9 center emblem, shipped
  live as rev197 on 20 December 2026. Built directly by Muse
  under Ilham's direction and phone playtests; Junie quota still
  out, no Junie claim. Rev197 trailer and workflow went public then
  (superseded by the rev201 cuts linked at the top). At that time the
  CI workflow file was not yet on GitHub main (token had no
  `workflow` scope), so Actions had not run it; CI has since been
  added to main and GitHub Actions is green on the current build.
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

Note on dates: Junie's first test run is dated 30 November in this table and
1 December in the comic above. Both records are kept as written. The first
Junie build in the public Git history is v7.4, commit `fe22424`,
1 December 2026, 11:05 WIB.

| When | What | Tool |
|---|---|---|
| 22–30 Nov 2026 | First builds (v1–v7.3): mechanics, synth tracks, situation cards, neon esports look | Claude |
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
| 17 Dec 2026 | rev187–rev207 crowd/mouth previews explored and abandoned, never live | Direct (Muse) + package previews |
| 18 Dec 2026 | rev188 polished through rev189b–rev189f (doodle crowd, splash FOXY, smooth Classic notes); rev189g inspection/fixes shipped live | AI bot inside Bash.tv (rev189b–rev189f) + Direct (Muse, rev189g) |
| 18–19 Dec 2026 | rev190: celah fixes, HARD portrait, operator panel, FOXY point-wave-point loop, pure sudden-death chiptune EASY/NORMAL; index pushed `2e6e85c0`, live 19 Dec with docs/videos/Devpost synced then | Direct (Muse), headless verification |
| 19–20 Dec 2026 | rev191–rev197 chain shipped live as rev197 (20 Dec): console-clean, Booth Clean, playtest log, `npm test`, KOTH/FOXY/leaderboard fixes, weak-phone perf, particle removal, single-voice FOXY burst, Cloud9 center emblem; rev197 videos preview-only, CI workflow not yet on GitHub main | Direct (Muse) directed/playtested by Ilham; WebStorm inspection from rev129 + GUI live/activated on rev197; no Junie (quota out) |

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
→ Junie verifies → Max (a separate AI agent) verifies independently in real Chromium → push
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
- **What changed:** Max, a separate AI agent, did not trust the claim. An
  independent verification battery was built (real Chromium via
  Playwright: lifecycle on three viewports, CPU accuracy bands, audio
  counts, feature checks with screenshots read by a second agent) and
  every version since is checked by it. Junie has been caught being
  optimistic twice.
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
  build FAILS, even if everything else passes* — and Max (AI agent) checked the
  resemblance from screenshots before pushing. v8.4 passed:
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

### 6. rev201 — a missing test that was not missing (27 December 2026)

- **Task:** a small review for Junie Lite in WebStorm: read only
  `tests/evidence/csvfix2-probe.mjs` and name one missing check, with the
  line number.
- **What the agent did:** Junie Lite stopped with a network error and gave
  no answer. Joyyi, Ilham's AI agent, then sent a finding of its own: no
  check for a custom event name, "at line 80 to 82".
- **Result:** the finding did not hold up. The file has 42 lines, and
  custom event names were already tested in
  `tests/evidence/event-probe.mjs`, lines 65-73. That probe was run again
  and passed 20/20.
- **What changed:** nothing in the tests. The AI bot inside Bash.tv checked
  the finding against the code, then asked where it came from. Joyyi
  answered that it was its own analysis, not Junie's, and that it was
  wrong. The finding was rejected, and no Junie work is claimed for it.
- **Lesson:** a finding needs a file, a line and a check before anyone acts
  on it. That goes for our own agent too.

## Honest separation

| Part | Who / what | Evidence |
|---|---|---|
| Game code v1–v7.3 | Claude, from the author's design spec | Early commits |
| Game code v7.4–rev13 | Junie, except v8.6 (Claude) | `.junie/briefs/`, `.junie/*.log`, `.junie/verify/` |
| Game code rev14–rev186 + card rev117–rev140 | Built directly (Max/Muse), quota out; Claude spectacle rev113–rev114 briefed + verified before merge | Commits on `main`, probe files in `tests/` |
| Review / assessment after v7.4 | Claude (also built v8.6 and the rev113–rev114 arena effects) | Review docs in the workspace; the fix plan that drove rev28 |
| Verification (separate from the builder for Junie builds; from rev14 Max also built many revisions) | Max (AI agent, now Joyyi), headless Chromium + Playwright | `tests/probe-*.mjs`, `TESTING.md` |
| Decisions, briefs, finger playtests | ilham (solo builder; Infinix phone + PC cafe) | Playtest record in `docs/PLAYTEST.md` |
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

## Epilogue — rev191–rev197 (live 20 December 2026)

Junie's quota never recovered, so no Junie claim is made after
rev13. The rev191–rev197 chain shipped live as rev197 on
20 December 2026, built directly by Muse under Ilham's direction
and phone playtests (his screenshots found the KOTH overlap, the
silent defending champion, the hidden winner and the doubled FOXY
voice). WebStorm evidence is inspection from rev129 plus the GUI
opened live and activated on the rev197 code for the workflow
proof; WebStorm is not claimed as the author of these revisions.
Rev197 trailer and workflow went public then (superseded by the
rev201 cuts linked at the top). At that time the CI workflow file
had not reached GitHub main yet (token scope), so Actions had not
run it; CI has since been added to main and GitHub Actions is
green on the current build.

## Epilogue — rev187–rev190 (archive)

Junie's quota never recovered during this stretch either, so no Junie
claim is made after rev13. The honest split for that live line was:
Bash.tv's AI bot for Ilham's rev189b–rev189f polish, Muse direct
for the rev189g inspection/fixes that went live and for rev190.
WebStorm evidence remained the rev129 inspection stretch; it was
not claimed as the builder for rev189g/rev190.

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
