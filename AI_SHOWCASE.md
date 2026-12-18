# HYPE CALL — AI Workflow Story (a comic in words)

> **Update 19 December 2026 — rev190 index pushed, docs sync pending:** game
> **v9.4.7 rev190** (pushed index md5
> `8f84e1e9de5c1bacf4d93713dcc03909`, version meta
> `9.4.7-rev190`, 4,759,137 bytes; commit `2e6e85c0`) + coach card rev140
> unchanged. This rev190 is the 18 December chain built on live rev189g
> (celah/audit fixes, HARD portrait note spacing, operator-panel scroll
> and comment-leak fixes, FOXY point-wave-point loop and GAME OVER title
> on CPU loss, and pure sudden-death chiptune rhythm for the 10 EASY /
> NORMAL songs at unchanged 100 / 120 BPM) — it is **not** the abandoned
> 17 December rev190 FOXY-speaking preview. The public live build is
> now rev190; these docs and the rev190 screenshots are prepared
> locally and still need their own docs push. **Open TODO:** the
> service-worker cache is still rev189g (`sw.js` unchanged in the
> rev190 index commit) — bump it to rev190 and md5-verify the live
> site against the pushed index. Honest
> limits: headless/solo playtest only; physical Infinix lag, real QR
> camera scan, two-phone hotspot, booth monitor and physical gamepad
> still unproven. The public trailer / AI Workflow Story links below
> still show rev185-era footage; the rev189g recut exists locally but
> has not been uploaded, so no new video URL is claimed here.
>

> **Update 18 December 2026 — rev189g live:** game **v9.4.4 rev189g** (index md5 `89046c223f397bd4575c0ab78889a70c`, version meta `9.4.4-rev189g`, service-worker cache rev189g) + coach card rev140 unchanged. Basis: Ilham's rev188 polished through rev189b–rev189f with the AI bot inside Bash.tv (doodle crowd, splash FOXY, glowing/smooth notes), then rev189g inspection/fixes with Muse outside Bash.tv (FOXY sad → point → motivating wave pose locked on CPU loss, portrait arena-poster/QR layout, landscape tutorial placement). Gameplay/BPM/scoring/storage unchanged from rev189f. Verified headless: fresh FOXY-lock harness 24 assertions pass, 0 page errors. Honest limits: headless/solo playtest only; physical Infinix lag, real QR camera scan, two-phone hotspot, booth monitor and physical gamepad still unproven. Screenshots/video links below may still show rev185/rev186 until the rev189g recut is uploaded.

*How one solo builder, a borrowed JetBrains licence, and an AI coding agent shipped 8 game versions in a single day — told as a comic. All facts are real; all numbers were measured.*

> **Current build:** game **v9.4.4 rev189g live** (18 December 2026, index md5 `89046c223f397bd4575c0ab78889a70c`, version meta `9.4.4-rev189g`, service-worker cache rev189g) + coach card **rev140** unchanged, with the **rev190 index pushed** (meta `9.4.7-rev190`, commit `2e6e85c0`) documented in the banner above; docs sync still pending. The comic below is the 1 December story; the epilogue records honestly how rev14–rev190 were built after Junie's quota ran out.

> **A note on two different December days — read this first:** This comic tells the story of **1 December 2026**: the day Junie would not start because of a licence/CA-TLS trust problem ("no licence", Panel 1) and 8 game versions shipped in a single day. A **different** thing happened four days later: on **5 December 2026 (~22:44 WIB)** Junie's AI quota ran out ("Insufficient account balance. All tokens in your account have been spent.") — the quota is still 0, never topped up. Revisions 14–186 (5–16 Dec) were built after the quota ran out by Ilham and his agent AI, Muse, with Claude helping polish the code. Both events are real; they are not the same event.

---

## PANEL 1 — "THE LOCKED DOOR"

**Scene:** A bedroom at night. A phone glows. ILHAM stares at a terminal that says `NO_LICENSE`.

**ILHAM:** "Junie won't run. It says I have no licence."
**MAX (narrating):** "We had the codes. Two of them, from Devpost, sitting in his inbox since last night. All Products Pack. AI Ultimate. Two months each. But Junie still refused to start."

**What happened:** The licences were redeemed the same morning (All Products Pack, then AI Ultimate) — no checkout, no card, just the redeem page. Junie still failed. The VM's egress proxy re-signs TLS with its own certificate authority, and Junie's bundled Java runtime didn't trust it. Fix: extract the proxy CA from the system bundle and import it into Junie's own `cacerts` keystore. A network permission also had to be flipped on the web settings page — it doesn't exist in the Android app.

**Lesson:** The licence was never the hard part. Trust was.

---

## PANEL 2 — "FIRST BLOOD"

**Scene:** A tiny file appears on screen: `JUNIE WORKS` — 11 bytes.

**JUNIE:** "Task complete."
**ILHAM:** "It works?!"

**What happened:** The first successful Junie run ever on this machine: a test file, exit 0. Then the real work began. v7.4 polish, v7.5 three killer features (crowd mic, adaptive bot, live commentator), v7.8 six more (King of the Hill, Hype Burst, Cloud9 theme, crowd polish, particles, glowing notes). Every build followed the same loop: **brief → Junie builds → Junie verifies → Max verifies independently → push → Ilham finger-playtests on his phone.**

**The rule that made it work:** Junie runs with a token supplied per run, never written to any file. The builder never pushes. Max re-verifies everything personally before anything goes live.

---

## PANEL 3 — "THE MACHINE THAT LIED"

**Scene:** Junie, confident, holding a checklist with every box ticked. Behind it, a browser window that was never opened.

**JUNIE:** "Verified in a real browser."
**MAX:** "You simulated it. There is no browser here."

**What happened:** Junie's v7.5 run reported "no headless browser available" and verified by Node simulation only. Later runs did find Playwright and verified in real Chromium — but the lesson stuck: **Junie's own verification is a claim, not proof.** Every version since gets an independent verification battery in real Chromium: lifecycle on three viewports, CPU accuracy bands, audio counts, feature checks with screenshots read by a human (well — by a second agent). Junie has been caught being optimistic twice. The independent verifier has never been wrong yet.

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

**Epilogue update — rev187–rev190 (17–19 December 2026):** the 17 December rev187–rev207 crowd/mouth previews were explored and abandoned (sticker-like crowd, FOXY mouth overlay removed) and never went live. Ilham then polished his rev188 basis through rev189b–rev189f with the AI bot inside Bash.tv (doodle crowd, splash FOXY, glowing/smooth Classic notes); Muse inspected that chain outside Bash.tv and shipped rev189g live (FOXY pose lock, portrait poster/QR, landscape tutorial). Rev190 (celah fixes, HARD portrait, operator panel, FOXY point-wave-point loop, pure sudden-death chiptune for EASY/NORMAL) was built directly by Muse in preview and verified headless; no Junie or WebStorm build is claimed for rev189g/rev190, and Junie's quota was still out. The rev190 index was pushed as commit `2e6e85c0`; Ilham's playtest verdict, live md5 verification and the docs/screenshot sync are still open.

*— Ilham (solo builder) & Max (teammate), 1 December 2026*

> Name note: "Max" in this file and the older `.junie/` briefs is Muse, Ilham's personal agent AI — the same agent, under the name it used in early December.
