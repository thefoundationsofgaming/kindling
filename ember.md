# Kindling, a warm front door

Snapshot written December 15, 2026. Cold stranger onboarding is the third delegated improvement. Relic supplied a fresh Go. These implementation choices are Ember's delegated rulings, each Relic's to overrule. DESIGN.md remains the append-only canon.

## Authority, rollback and commits

Rollback before this improvement: 57df02ca33489c00bddc5466c3e0e2e824939e99.

Initial engine: 01cc2b2aa89d594cbe0a39c1f8704a762fb3fc50
https://github.com/thefoundationsofgaming/kindling/commit/01cc2b2aa89d594cbe0a39c1f8704a762fb3fc50

Initial canon: a1cb00d708cef036acd4f55daa17129cb6436039
https://github.com/thefoundationsofgaming/kindling/commit/a1cb00d708cef036acd4f55daa17129cb6436039

An intermediate snapshot was committed at dbda0c81ca8d7747d142dc93455fd0c815225aa7 before the final direct-guide audit.

Final engine: a299da5f773d6b4cb2b9d7a08d5c3fdca9da1950
https://github.com/thefoundationsofgaming/kindling/commit/a299da5f773d6b4cb2b9d7a08d5c3fdca9da1950

Append-only clarification: e98c68d34b3b3f15c50c82b03b363fb6c8070d04
https://github.com/thefoundationsofgaming/kindling/commit/e98c68d34b3b3f15c50c82b03b363fb6c8070d04

This refreshed snapshot is its own final commit. Its SHA and final Pages outcome belong in the task report, not an invented self-reference here. The previous DESIGN.md prefix, all 260244 characters, is retained exactly. The initial append totaled 267249 characters; the clarification brings the exact preserved-prefix readback to 269067 characters. The full engine readback and deployed source both equal the intended 185044-character index.html exactly.

## What a stranger sees

WELCOME. My delegated ruling, Relic's to overrule: a fresh save receives a Kindling welcome, two short plain explanations of cozy endless puzzles and browser-local automatic saving, nothing to buy, and one Begin button. Begin closes immediately, even before art boot finishes. No mascot or forced sequence exists. Presentation consumes the welcome flag, so a mid-visit reload does not repeat it.

HELP. My delegated ruling, Relic's to overrule: the existing hint band contains the always-visible How to Play entry. A new-genre goal uses a separate button beside it. One tap tucks away only the goal; How to Play opens directly even while the goal is present. The compact guide explains all six goals, five concurrent mosaic commitments, match moves, lives and forgiving misses, tool earning and capacity, and the daily. The copy can scroll inside its bounded card; the close button remains visible. Nothing opens automatically for a returning player.

GOALS. My delegated ruling, Relic's to overrule: six independent flags distinguish mosaic, match three, seek, memory, difference and forged mosaic. First entry offers a plain goal, consumed immediately on presentation. One tap dismisses it; ignoring it never locks the board or changes a clock. Daily entry uses the same genre flags. There is no second daily tutorial.

RETURNING SAVES. My delegated ruling, Relic's to overrule: onboarding writes only kindling-onboarding. Its data is welcome plus six genre booleans. Before startup writes lives, an old level, lives, records, losses, tools or daily key without valid onboarding data conservatively marks all flags seen. Even an old save at level one stays quiet. A level link alone is not persisted progress. Valid existing flags continue to govern subsequent visits. The migration does not rewrite ladder, records, tools or daily data.

FIT. My delegated ruling, Relic's to overrule: use the old hint band, not a puzzle target or the tool/Daily shelf. Wood, amber edging, cream copy and compact glass buttons stay within the inherited palette. No onboarding sound, animation, timer, image, dependency, service worker, purchase prompt or shame copy is introduced. Existing hint handlers still maintain their original hidden text. The warm restart's implementation is unchanged; no separate onboarding reset is introduced.

## Laws that remain

One inline CSS/JS index.html, zero dependencies, static GitHub Pages. No service worker. No user-facing version numbers. No em or en dashes in added writing. JSDoc headers and intent comments support hand editing. Credit stays Designed and Made by Relic & Ember Studios.

The endless sixty-level cycle repeats six ten-level genres forever with capped difficulty: mosaic, match three, seek, memory, difference, forged mosaic. Minimum-ten chip law and queue/commitment mechanics are intact. Lives cap at ten and regenerate one every five minutes. Seek, memory and difference forgive five misses and spend one life on the sixth. Existing timers, pause behavior, art, sound toggle and reduced-motion gates remain.

Tongs, Hammer, Lantern and Bellows retain their effects and applicable genres. Every three endless clears earn one in that fixed order, with three charges maximum each. Nothing is bought. Daily remains one seeded UTC-date puzzle, rotating genres, fixed moderate tuning, no lives or tools, first terminal attempt recorded, replay for joy, local streaks and recent history. Endless progress is restored after daily exit. Records, twenty-item gallery pagination, jump links, retryable resource errors and warm restart confirmation are unchanged.

## Verification and its limits

Isolated same-origin frames ran the complete production source with Map-backed storage installed before scripts. Fresh welcome, immediate Begin, guide open/close, reload after dismissal, and reload with an offered-but-undismissed hint all passed. Each genre offered one hint and no repeat. Delaying boot before dismissal proved Begin works before the board loads; after reloading that save, welcome stayed dismissed and the first mosaic hint appeared normally. A real memory reveal was accepted while its hint remained visible with no open dialog.

A simulated level-twenty-one save with a record and tool counts received no welcome or hints across all six genres, preserving its original progress, record, tools and settings. A copy of the actual owner-save pattern also migrated quietly. These are isolated fixtures, not a reset of the owner's browser save.

The initial forty-two genre/viewport cases passed. A final audit separated help from goal dismissal, then all forty-two split-band cases passed again, including direct guide opening before goal dismissal, clean guide closing and one-tap goal dismissal with help still visible. Hint buttons stay in bounds, do not overflow, and do not overlap board, slots, bank, genre controls, tool shelf or Daily card. Welcome and help fit all seven requested viewports: 390x844, 320x568, 375x667, 430x932, 768x1024, 1280x800 and 844x390. Help close stays visible and copy scrolling is intentional. No canvas screenshot supplied any verdict.

Baseline/candidate token and room decode counts match: mosaic zero/zero, match three zero/zero, seek twelve/one, memory twelve/zero, difference zero/one, forged mosaic zero/zero. All scenes became ready with no captured script errors. Sound-off/reduced-motion fixtures retained those settings with zero sound events. These are decode counts, not transfer-byte measurements. Injected seek, memory and difference resource failures left no ready scene, clean retry copy and no spent life; original-loader restoration and retry succeeded. This is not every Safari decoder or network failure. Both production scripts parse. No engine simulation function was rewritten.

Engine Pages run succeeded:
https://github.com/thefoundationsofgaming/kindling/actions/runs/49592670187
Canon Pages run succeeded:
https://github.com/thefoundationsofgaming/kindling/actions/runs/49593336063
Live source was fetched and compared exactly, rather than inferred from a successful deploy alone. Final-engine and clarification deployment outcomes are recorded in the task report.

## Owner save protection and inspection incident

The main inspection tab's ambient seek timer expired during work, changing its loss/life keys. Ladder and records did not change. The task-entry Kindling storage snapshot was restored byte for byte. A full-lives timestamp later kept refreshing from a remaining browser context, despite a temporary inspection write guard. The authenticated browser profile was therefore reconnected without clearing it, with only the inert manifest page open. The original lives value was restored again, and the complete fourteen-key storage fingerprint matched the task-entry snapshot. The game was not reopened at top level afterward. All original fixtures and gameplay inspection contexts were closed. Final split-band regression frames also used Map-backed storage; reloads and an owner-pattern fixture stayed quiet, and repeated full storage fingerprints still matched. No inspection guard or test seam was committed. Do not describe the owner's save as never touched; it was restored after ambient gameplay changed it.

## Real iPhone verdict remains open

Relic's iPhone remains the visual verdict: ornate appearance, physical small-text readability, finger comfort, browser chrome, safe areas, orientation, hardware audio, frame pacing, memory pressure and actual phone reload continuity are unverified there. Instrumented geometry and desktop persistence do not settle them. Existing art/findability caveats remain open.

## Hand-edit map and retest

onboardingRead owns conservative migration. onboardingSave writes only its flag key. onboardingEnter consumes a genre on presentation. onboardingDismiss hides only the separate goal, leaving the guide entry available. onboardingShell mounts only text controls. onboardingAudit exposes copied flags for instrumentation. The integration points are the load-entry hook, shell mount, CSS and read-only audit exposure. Existing gameplay functions remain the source of truth.

Main screen: https://thefoundationsofgaming.github.io/kindling/
Genre links: ?level=1, ?level=11, ?level=21, ?level=31, ?level=41 and ?level=51 on that page. Later-cycle retest: ?level=1201. Existing progress stays quiet intentionally. Use a genuinely separate fresh browser save for welcome testing; never erase the owner's save. Daily is entered from its card.
