# It passed. I still said no.

**How I built Hype Call with AI, and why "done" was not enough**

An AI redrew my mascot, and the drawing passed its check. I replaced it the next day. Later, another AI finished a whole
new crowd for my game. I sent it back the same night. Nothing was broken either time. It just was not my game anymore.

I built Hype Call solo with an Android phone and a PC at an internet cafe. I directed the AI tools, tested on my own
phone, and decided what stayed. The commits and files are linked so you can check them.

## The loop

1. **Brief.** I decide what to build and what counts as done.
2. **Build.** An AI tool writes it.
3. **Check.** Tests run in a real browser. For the Junie builds, a different AI did this.
4. **Playtest.** I play it on my phone. If it feels wrong, it goes back to step 1.

## 1. A prompt that worked: "the build FAILS"

Junie drew our mascot, FOXY, in [v8.3](https://github.com/ilhambuilds/hype-call/commit/ef89cd0). I played it and FOXY did not look like the reference. So the next
brief had one hard rule:

> If the redrawn FOXY does not clearly look like the reference fox [...] the build FAILS, even if everything else passes.

Junie redrew FOXY the same evening, and [v8.4](https://github.com/ilhambuilds/hype-call/commit/6153bae) passed. The full brief is in
[.junie/briefs/v8.4.md](.junie/briefs/v8.4.md).

That was not the final FOXY. The next day I replaced the code-drawn fox with new artwork, made by my AI agent Joyyi under my direction, in
[v8.9.3](https://github.com/ilhambuilds/hype-call/commit/5190191), because I wanted FOXY to feel more alive, with stronger art. That is
my taste. Even when I draw by hand, it has to really match the reference. Junie's drawing is gone from today's game, but its work on
making FOXY talk, with a moving mouth, carried on.

**What I learned:** a clear way to fail works better than a long list of wishes.

### It was never just one brief

Junie worked from 17 written briefs. What I noticed while playing became its next task:

| What I said | What Junie changed | Brief |
|---|---|---|
| No AI voice for the commentator | Chiptune sounds instead | [v8.0](.junie/briefs/v8.0.md) |
| FOXY must really match the reference | Full redraw | [v8.4](.junie/briefs/v8.4.md) |
| The sound crackles on my phone | Lighter audio for slow phones | [v8.9.1](.junie/briefs/v8.9.1.md) |
| The theme art vanished on my slow phone | Art kept as a still picture | [doodle brief](.junie/briefs/foxy-doodle-low-v894.md) |
| I picked a different voice for FOXY | All three voice lines replaced | [voice brief](.junie/briefs/foxy-voice-pb1-v894.md) |

The crackling sound shows how fast this went. On 2 December I heard it on my phone at about 02:57 at night. Junie started
at 02:58, and the fix was [committed](https://github.com/ilhambuilds/hype-call/commit/56689d1) at 03:13. Junie's own [log](.junie/junie-v891.log) ends with a note that the
final audio still had to be heard on my phone. It could not hear the result. I could.

## 2. Getting unstuck: Junie would not start

Junie kept failing with a licence error, even though the licence was active. The real cause was the build machine: its
network used its own security certificate, and Junie's Java runtime did not trust it. Adding that certificate to
Junie's trust store fixed it. On 1 December 2026, eight Junie versions followed in a single day, from
[v7.4](https://github.com/ilhambuilds/hype-call/commit/fe22424) to [v8.4](https://github.com/ilhambuilds/hype-call/commit/6153bae).

**What I learned:** the error said "licence", but the problem was trust between two machines.

## 3. A claim is not proof

For v7.5, Junie reported "verified in a real browser". No browser was available in that run, so it had only run a
simulation. After that, a second AI agent ran its own checks in a real browser before a Junie build went live.

## 4. What WebStorm found

A WebStorm inspection on 12 December found real mistakes: a font style the browser ignored, variables leaking out of a
function, and outdated text functions in the QR code. They were fixed in [rev129](https://github.com/ilhambuilds/hype-call/commit/119c6b0), and the eight fixed
warning types went down to zero.

WebStorm was also used to test the tests. The leaderboard check passed 10 of 10. Then an old bug was put back on
purpose in a throwaway copy, and the score dropped to 8 of 10. So the test really catches that bug.
Try it: `npm run test:mutation`. More in [JetBrains workflow](docs/JETBRAINS_WORKFLOW.md).

## 5. What I rejected

| AI made | My decision | Why |
|---|---|---|
| A robot voice at every combo ([v7.5](https://github.com/ilhambuilds/hype-call/commit/1074289)) | Replaced with chiptune sounds ([v8.0](https://github.com/ilhambuilds/hype-call/commit/4329737)) | It was noisy on my phone |
| The first FOXY ([v8.3](https://github.com/ilhambuilds/hype-call/commit/ef89cd0)) | Redrawn ([v8.4](https://github.com/ilhambuilds/hype-call/commit/6153bae)), then replaced with new artwork ([v8.9.3](https://github.com/ilhambuilds/hype-call/commit/5190191)) | It did not match the reference, and later I wanted stronger, livelier art |
| An animal crowd, as an experiment | Went back to the original fans | The animals looked like stickers |
| A full redraw of the crowd | Kept the original fans, then polished their clothes, movement and props | The crowd is part of the game's identity |

I tried many crowds because I get restless when something is not right yet. I keep experimenting until it fits my
taste. In the end, the original fans were the ones worth keeping.

## 6. When the quota ran out

Junie's quota ended on 5 December 2026. The work continued with my own AI agent, Claude and the AI bot inside Bash.tv.
No Junie work is claimed after that date.

Part of the reason was probably how we worked. The game is one file, and it grew from about 90 KB in v7.4 to 3.2 MB by
5 December, mostly voices and pictures stored as text. Large files, long briefs and repeated fixes all use quota. I do
not have the usage numbers, so this is a likely cause, not a measured one.

**What I learned:** next time I would keep sound and art out of the file the AI works on.

## Limits

- WebStorm was used to inspect, test and debug. Code changes were applied by script.
- The WebStorm sessions ran on my AI agent's machine, with my licence.
- Gamepad support was tested with simulated input, not on physical hardware yet.
- I am the only person who has playtested so far.

Who did what, with dates: [docs/WORKFLOW.md](docs/WORKFLOW.md).
