# Kindling working snapshot

December 15, 2026. Improvement four: lifetime warmth and milestone gifts.

## Source of truth

Repository: https://github.com/thefoundationsofgaming/kindling
Live main screen: https://thefoundationsofgaming.github.io/kindling/
Rollback before this improvement: 2fc475cd403ed9573dc11dd2e27d6a0a02bb62f7

Implementation: 0c32ec9c5084ea10a37e99b401df492b2eadb499
https://github.com/thefoundationsofgaming/kindling/commit/0c32ec9c5084ea10a37e99b401df492b2eadb499

Append-only canon: 8f460726a543aeaecc02cb7bf752bf10d1b67590
https://github.com/thefoundationsofgaming/kindling/commit/8f460726a543aeaecc02cb7bf752bf10d1b67590

This snapshot is committed separately after those changes. Read DESIGN.md as append-only canon. Each new design choice is my delegated ruling, Relic's to overrule. The original 269067-character canon prefix was preserved exactly; the complete 274537-character result matched the intended append on immutable readback. The 194227-character production source also matched exactly. The implementation Pages run succeeded:
https://github.com/thefoundationsofgaming/kindling/actions/runs/49604148560
The closing task report records this snapshot's commit and final deployment.

## What shipped

Stats is a direct main-screen item beside How to Play, using only the inherited hint band. It is tucked away while the existing first-genre goal is offered so that the separate goal and direct guide retain their existing controls. The compact warm ledger uses a scrolling copy region with its close button outside that region. No new art, dependency, service worker or external request path was added. The source addition is about nine kilobytes. Credit remains Designed and Made by Relic & Ember Studios.

The additive kindling-hearth key stores endless clears, six genre totals, daily days played and cleared, tools earned, chips eaten, treasures found, pairs brought together, differences spotted, moves, the reached ladder level, and pending and seen gift identities. Current and best daily warmth are derived from the durable daily history. The read-only kindling.hearth audit exposes detached numbers for instrumentation.

My delegated ruling, Relic's to overrule: endless clears include replays and daily outcomes are counted separately. A daily day played is its first finished attempt, whether won or lost. Both daily warmth streaks follow the existing participation-day rule, not a new win-only streak. Daily action counters still count actual actions during replays, while first-finished daily totals remain immutable.

My delegated ruling, Relic's to overrule: old cleared records credit one clear each in the correct repeating genre. The stored ladder is shown separately rather than invented as a total of clears. Daily records reconstruct finished days, successes and participation streak history. Earlier chips, tokens, pairs, differences, moves and tools are unknowable and begin at zero. Existing evidenced milestone thresholds are quietly honored instead of replaying a stack of old gifts. Migration never rewrites old ladder, lives, record, tool or daily keys.

My delegated ruling, Relic's to overrule: a chip is counted when its whole helping is consumed, not for each picture pixel. Tools count only actual charges added, not a shelf already full. A move is an accepted chip dispatch, valid match swap, two-card turn, or tap within a seek or difference painting. Finds and matches count only accepted events.

My delegated ruling, Relic's to overrule: gifts mark the first endless clear of each genre; total endless clears at ten, twenty-five, fifty, one hundred, two hundred fifty, five hundred and each doubling thereafter; best daily participation streaks at three, seven, fourteen, thirty and one hundred days; and daily clears at ten, fifty and one hundred. Stable identities and a persisted queue prevent duplicate gifts. A shown gift is marked seen before presentation.

My delegated ruling, Relic's to overrule: gifts appear only inside an already-open win panel, never in an active puzzle or running timer. Several crossings may share one card. Tuck away removes it in one tap; Next does not require dismissal. A queued gift may wait for the next win. A small CSS ink glow replaces heavier motes. The app motion setting and system reduced-motion preference both suppress it. The existing sound toggle gates the soft tone. No nag, notification, comparison, purchase, loss framing or pressure is introduced.

## Invariants retained

Endless six-genre sixty-level cycles, capped difficulty and flourishes, minimum-ten chip law, ten lives and five-minute regeneration, forgiving slips and sixth-miss loss, all timers and tool effects, three-clear earning and three-charge caps remain. Daily keeps seeded UTC identity, rotating genre, fixed tuning, no lives or tools, first terminal record and replay for joy. Onboarding flags, existing-save silence, welcome and direct guide remain. Records, twenty-item gallery pages, sound and motion settings, jump links, warm restart confirmation and retryable resource failures remain. Intentional full restart resets the new ledger with the other Kindling save keys.

## Instrumented verification

Tests ran complete production source in same-origin frames with in-memory localStorage installed before any game script. No canvas screenshot supplied a verdict. Test state was never written through those frames to the owner's saved game.

Thirty ledger checks passed, including fresh zero counts; a simulated level-twenty-one backfill with exactly four cleared records split two and two across its evidenced genres; zero invented action or tool history; ledger persistence; six genre increments; duplicate-win protection; active-puzzle gift refusal; one-tap dismissal with Next available; reduced-motion plain card; and once-only thresholds through two thousand clears. Daily history checks covered all requested streak and daily-clear thresholds, including one hundred consecutive participation days with only fifty successes.

Eleven accepted-gameplay probes passed for mosaic dispatch, a whole consumed helping, valid match swap, memory pair and turn, difference find and tap, seek token and tap, and actual versus full-shelf tool earning. All required scenes became ready.

Stats bounds, row text overflow, horizontal copy overflow, scroll region and separate visible close passed all seven requested viewports: 390x844, 320x568, 375x667, 430x932, 768x1024, 1280x800 and 844x390. Forty-two additional button cases, six genres across those viewports, passed bounds, text overflow, separate-help overlap and puzzle, bank, slots, genre-control, tool-shelf and Daily-card overlap checks.

A complete seeded level-twenty-one boot preserved every supplied ladder, record, tools, lives and daily JSON string byte for byte, migrated onboarding silently, credited four supported clears, and kept unknown counters at zero. A new frame loaded a serialized ledger after a ten-clear gift had been shown and dismissed: ten clears and seen identities survived, pending stayed empty and the gift did not repeat.

Fresh independent genre fixtures matched the established token/room decode matrix: mosaic zero/zero; match three zero/zero; seek twelve/one; memory twelve/zero; difference zero/one; forged mosaic zero/zero. These are decode counts, not transfer-byte measurements. All six fixtures became ready. Original and candidate loader, seek-load, extra-load, endless-definition, timer, tool-read/spend, gallery, daily-definition/streak/start/exit, onboarding and life-regeneration function segments were byte-identical.

Injected seek, memory and difference resource failures left no ready scene, retry copy and no spent life; restoring the original loader and retrying succeeded. The actual sound-off tone guard left the sound count unchanged. Direct daily-record probes proved that a first failure followed by a replay success still counts one played and zero cleared; a second day's first success followed by a replay failure yields two played and one cleared. Existing first-outcome behavior is intact.

## Save-protection inspection incident and limits

The original top-level seek page was inadvertently left running during early inspection and its ambient timer expired once. Its one added loss was reversed from five to four. Readback then confirmed the original zero-based ladder twenty, existing clear-record key twenty-one and ten lives. No original clear record, tool or daily edit or restart was made. The top-level game and all its child fixtures were closed, and remaining work used an inert manifest page. The entry life timestamp was not captured, so exact preservation of that timestamp is unverified and must not be claimed. Full lives had naturally regenerated before recovery. This was an inspection incident, not a shipped rule or test shortcut.

Real iPhone rendering, physical taps, hardware audio, VoiceOver behavior and pixel-dependent house-style judgment remain Relic's verdict. Geometry checks are not pixel or usability approval. Failure injection does not cover every Safari decoder or network fault. No claim is made of a complete captured browser-console-error census. No service worker is added.

## Retest entry points

Main and Stats: https://thefoundationsofgaming.github.io/kindling/
Matching kiln: https://thefoundationsofgaming.github.io/kindling/?level=11
Atelier seek: https://thefoundationsofgaming.github.io/kindling/?level=21
Memory pairs: https://thefoundationsofgaming.github.io/kindling/?level=31
Spot the difference: https://thefoundationsofgaming.github.io/kindling/?level=41
Forged mosaic: https://thefoundationsofgaming.github.io/kindling/?level=51

Links select a displayed level for playtesting without replacing the stored ladder on entry. Advancing normally still saves as designed. Dismiss a first-genre goal to reveal Stats if needed. No unsafe solve shortcut or milestone trigger is exposed in production UI.
