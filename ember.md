# Kindling working snapshot

December 15, 2026. Improvement five: ambient room tones. This closes the five delegated improvements.

## Source of truth

Repository: https://github.com/thefoundationsofgaming/kindling
Live main screen: https://thefoundationsofgaming.github.io/kindling/
Rollback before this improvement: a0433ffa2d4354685051f3f7f3a6a29923c84e83

Implementation: 9fdaa3ce01a5a0a1f2d0b48ee1d572b4488453d1
https://github.com/thefoundationsofgaming/kindling/commit/9fdaa3ce01a5a0a1f2d0b48ee1d572b4488453d1

Append-only canon: f4adae42ddb4eb9df19493ae03eeca8827654609
https://github.com/thefoundationsofgaming/kindling/commit/f4adae42ddb4eb9df19493ae03eeca8827654609

This snapshot is committed separately after those changes. The closing report records its own commit and final Pages deployment. Each new choice is my delegated ruling, Relic's to overrule, recorded individually in DESIGN.md. Its original 274537-character prefix is preserved exactly; the complete 280610-character canon matched immutable readback. Production index.html is 200371 characters and matched immutable source and live fetch exactly. Both scripts parse.

## What shipped

Seven bounded, locally synthesized Web Audio rooms, no new assets or dependencies. Opening mosaic is a warm kiln hum with softened ember grain. Match-3 is gentle workshop air with continuous detuned glass partials, no note sequence. Seek is an attic hush and rounded distant clock swell. Memory is paper-and-wood stillness. Difference is study-lamp quiet. Forged mosaic is a lower, deeper kiln breath with stronger warm air. The hearth is quietest. Slow modulation evolves over a filtered eight-second noise loop, not a melody or stinger.

The inherited main screen is already a playable board, not a separate lobby. Before a playable room is mounted and while welcome, settings, guide, gallery or Stats is open, the identity is hearth. The mounted board uses its genre, including daily genres and repeating endless cycles. Win and loss panels keep the room. No screen, control or layout moved.

## Exact sound rules

- The existing Sound toggle is the sole preference. Ambience has no new save key or schema.
- No context, nodes or audio attempt before a trusted pointer or keyboard gesture. Untrusted input is ignored. Off creates nothing. Unsupported or rejected audio stays silent without changing play.
- The shared context is created lazily, once. State changes reconcile a running room or release interrupted ambience. No timer attempts an unlock.
- Entry fades from zero over 2.4 seconds. Room departure fades to zero over 1.8 seconds, then its cleanup timer stops every owned source and disconnects every owned node after 1.9 seconds. Rapid transitions retain only their brief fade tails.
- Mute and backgrounding release current and retiring room graphs immediately. Mute suspends the shared context, so old event tails cannot keep sounding. Sound-on resumes the existing context and fades the current room in.
- A hidden tab disposes ambience and suspends an existing running context. Returning resumes only an already unlocked context, through the existing sound gate, with a new fade. A failed browser resume is silent until an allowed later gesture or return.
- Master room gains range from .004 to .008. The existing event sound envelope peak stays .055. There is no volume escalation, reward ramp, stinger, melody, sequencer or sound-driven gameplay.
- Every graph owns its sources, nodes and cleanup timer. No per-frame audio work, downloads, background poll, service worker or dependency.

## Verification and scope

Forty one lifecycle assertions passed in isolated instrumented fixtures. They cover silent startup, ignored untrusted events, sound-off zero allocations, a single unlocked context, exact graph identities and counts at levels one, eleven, twenty one, thirty one, forty one, fifty one and sixty one, hearth panels, entry ramps, non-instant departure, delayed complete release, toggle off and on, visibility pause and return, unchanged event-sound envelope, protected save pattern and no fixture errors. Base hearth, memory and difference graphs have four sources and ten nodes; mosaic and forged have five and twelve; matching and seek have six and fourteen.

The same forty one checks passed again against the fetched deployed source. That fixture included a level-twenty-one ladder pattern, clear records, the existing loss count, tools, ten lives and a previous daily record. Audio transitions preserved all supplied non-audio save values byte for byte. A fixed clock prevents the inherited full-life timestamp refresh from being mistaken for an audio save write. These are synthetic save patterns, not a claim to have inspected or reconstructed the owner's actual save.

Native OfflineAudioContext rendered all seven graphs at 44100 Hz for four seconds each. Every output sample was finite, all peaks were below .009, and every first-tenth-second RMS was below its settled RMS. This verifies real graph construction and quiet, gradual signal entry, not beauty or real-device playback. No audible listening judgment is claimed.

Baseline and ambient fixtures also exercised matching, seek, memory and difference load paths with controlled token and painting failures. Loader-call sequences, retry requests, text, ten lives and entire fixture saves matched exactly. Neither created an audio context before a gesture; neither reported fixture errors. Mosaic was not replayed through the asset-free renderer because its inherited painted-pigment invariant requires boot assets. Its production path remains unchanged.

Reversing the four focused audio edits reproduces the original source exactly. All other source, tuning, game sound functions and call sites, lazy loaders and error branches are byte-identical. The complete CSS and HTML layout prefix is identical. Audio creates no asset requests. Loader invocation counts in the exercised fixture paths matched baseline. This is targeted audio and regression instrumentation, not a fresh complete playthrough of every inherited mechanic.

Tests used an inert manifest page and opaque sandbox frames, with in-memory localStorage installed before any game script. Startup asset boot was suppressed in fixtures; dormant raster-reading methods were disabled there only. Production raster code was never changed. No canvas screenshot or pixel read was used as verification. This task never opened the real game as a running top-level page and never read or wrote the owner's localStorage. Test frames are removed at closeout.

## Inherited laws retained

Endless sixty-level cycle: mosaic eating, match-3, seek, memory pairs, difference and forged mosaics. Difficulty caps and existing tuning remain unchanged. Ten maximum lives, one per five minutes; five misses forgiven and one life on the sixth in seek, memory and difference. Existing timers and minimum-ten law remain. Tools are Tongs, Hammer, Lantern and Bellows, one charge per three cleared levels, cap three each. Daily keeps its UTC seed, rotating genre, first finished attempt and streak rules. Onboarding, one-time hints, honest stats backfill, milestone gifts, records, twenty-item gallery pagination, retryable loading, level links, reduced-motion behavior and warm restart confirmation remain unchanged. No new storage or save migration. No service worker ever.

Fit law, wood grain, fired glass, ornament, all inks and credit stay unchanged. Designed and Made by Relic & Ember Studios.

## Deployment and retest

Implementation Pages deployment succeeded:
https://github.com/thefoundationsofgaming/kindling/actions/runs/49612768733
The live source was fetched without running the real game and exactly matched the committed implementation. The closing report records the final snapshot deployment.

Main screen: https://thefoundationsofgaming.github.io/kindling/
Mosaic: https://thefoundationsofgaming.github.io/kindling/?level=1
Matching: https://thefoundationsofgaming.github.io/kindling/?level=11
Seek: https://thefoundationsofgaming.github.io/kindling/?level=21
Memory: https://thefoundationsofgaming.github.io/kindling/?level=31
Difference: https://thefoundationsofgaming.github.io/kindling/?level=41
Forged mosaic: https://thefoundationsofgaming.github.io/kindling/?level=51

## The phone is the verdict

Unverified: actual sonic warmth, pleasantness, layering, clock and ember character, long-session comfort, real-speaker balance and iPhone Safari gesture, interruption and background behavior. This improvement is judged by ear above all. Relic's real iPhone is the verdict. No instrumentation result is a substitute for that listening pass.
