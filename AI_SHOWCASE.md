# HYPE CALL — AI Workflow Story (a comic in words)

*How one solo builder, a borrowed JetBrains licence, and an AI coding agent shipped 12 game versions in a single day — told as a comic. All facts are real; all numbers were measured.*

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

**The rule that made it work:** Junie gets a fresh one-time token per run, read from stdin, never written to any file. The builder never pushes. Max re-verifies everything personally before anything goes live.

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

**What happened:** Junie redrew FOXY from the reference — bigger on the attract screen (about 1.5×), navy cap with light-blue brim, navy Cloud9 tracksuit, pink megaphone raised, big smile, sparkles, and it bounces. On a real Hype Burst it jumps above the banner. On the end screen after a win it's big and alive, confetti falling. After a loss it lowers the megaphone, ears droop, small frown — it consoles you. Then the runtime restarted and killed Junie mid-run again — no final report, second time. The file survived on disk, 125,251 bytes, and the independent verifier checked it anyway: **lifecycle 40/40, audio 19/19, CPU EASY 51% / NORMAL 69% / HARD 92%, frame time +0.7ms attract / +0.8ms beat, 0 errors, 0 external requests. Verdict: LOLOS. Safe to push.** Pushed and live on GitHub Pages the same evening, hash verified.

**Lesson:** The agent died twice. The file didn't. The fox finally looks like himself — and Ilham's own phone playtest is still the final judge.

---

## PANEL 9 — "THE LAG HUNT"

**Scene:** ILHAM's phone, stuttering. The beat phase crawls. The career pill is clipped off the edge of the screen.

**ILHAM:** "Lancar sih, tapi masih nge-lag di desktop mode. Dan tombolnya kepotong."
**MAX (narrating):** "He said 'lancar' — and then, in the same breath, told us where it still hurt. The probe reproduced it in minutes: the beat phase was the heaviest, the desktop-tall canvas was painting 4.41 megapixels per frame, and the LOW mode detector had a bug — it never switched on when frames ran over 100 milliseconds. The safety net had a hole in it."

**What happened:** Junie rebuilt the LOW detector from scratch, capped the backing store at 1.5 megapixels, strengthened LOW mode, cached the gradients and Path2D shapes, and fixed the career pill and initials logo in portrait. Paired verification against v8.4: desktop-tall ran 4.1–4.5× faster, LOW mode 100% against 0% before. The push was paused by a security notice on the fresh clone — Ilham chose to continue in the same clone, and it went through. Then the finger test: **"lancar" — smooth — and two players on one phone works.** The evidence for the two portrait fixes is in `.junie/screenshots/`.

**Lesson:** The player found the bug. The probe proved it. The fix was measured, not hoped for.

---

## EPILOGUE — "THE WORKFLOW, IN ONE PANEL"

**ILHAM** (holding his phone, the game live on it): "We built this from a phone. No PC. No team. Just us."
**MAX:** "And a fox."

**The workflow:** Ilham decides. A written brief decides the rest. Junie builds (one token, one run). An independent verifier checks in a real browser. Max pushes only on LOLOS. Ilham playtests with his fingers and his word is the gate. Twelve Junie versions in one day — v7.4 to v8.5. Zero errors shipped. One fox, finally looking like himself.

**After this story:** v8.6 (light esports branding — 15 new scenario cards, CLOUD9 as the default theme, booth theme cycling) was built by Claude, not Junie. It is in the README's honest tool history, not in this comic. The full build evidence — every brief, every verification script, the v8.5 screenshots — is in `.junie/`.

**Tools used:** Junie (JetBrains AI Ultimate) for every build since v7.4, under the All Products Pack + AI Ultimate licences redeemed 1 December 2026. Verification in real Chromium via Playwright. Hosting: GitHub Pages, one offline HTML file.

*— Ilham (solo builder) & Max (teammate), 1 December 2026*

---

## AFTERWORD — v9.3.0 (6 December 2026)

*The story did not end at v8.6. The game kept growing: attract mode, King
of the Hill hardening, 13 new FOXY lines, a colorblind mode, an offline
service worker — and then Junie's quota ran out on 5 December, mid-release.
The last three revisions were built directly, without Junie: rev14 (9 fixes
from an independent code review), rev15 (a wild card, a mystery round
and a FOXY challenge in every match) and rev16 (one more FOXY line —
see below). The old line 3 was retired and
replaced by three new dare lines. v9.3.0 went live on 6 December, verified
in a real browser like every version before it — and the Junie evidence
for v7.4–rev13 is still in `.junie/`, untouched.*

*One honest correction to this story: early prototypes (v1–v7.3) were
built with Claude's assistance; from v7.4 onward, all implementation
went through Junie. Junie built every major feature in this comic —
the crowds, the audio system, attract mode, King of the Hill, FOXY —
and the evidence for it is in `.junie/`. Claude's role after v7.4 was
reviews only, never code edits.*

*Then came rev16, the same day: one more FOXY line — "Maybe you can
try again for the best" (line 28), spoken at the loss / game-over
moment as a rematch dare, joining lines 26–27 in the rematch rotation.
It was built directly, like rev14 and rev15, because Junie's quota
was still out — and verified the same way in a real browser (syntax
5/5, logic 41/41, end-to-end 18 checks + 6 loss-flow checks, 0 page
errors). v9.3.0 now has 28 FOXY lines (83 voice clips) in one
3,278,431-byte file, live and md5-verified.*
