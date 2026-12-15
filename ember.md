# Kindling development snapshot

## WHAT THIS IS
Kindling is a painted storybook puzzle about little embers eating a picture, one exposed matching-color block at a time. The workshop is warm wood, glowing glass chips, and a friendly fire.

Designed and Made by Relic & Ember Studios.

## THE LAWS THAT HOLD
The ownership,exposure,queue and guaranteed-opening laws below describe mosaic mode. Match-3 collection rules, seeking findability rules and their no-absolute-timing-guarantee caveats are recorded in WHERE WE ARE and DESIGN.md.

- Picture pieces are cardinal-connected and contain one pigment. Every picture pixel belongs to exactly one piece, with full coverage. Startup assertions enforce connectivity and ownership.
- Color plus exposure is the whole eating law. A chip is a color and number budget, never wired to a particular picture piece. Any matching pixel may be eaten only when it touches open space on a cardinal edge. Check at commitment, arrival, and before every bite.
- Four independent queue columns advance vertically only in the selected column. Five committed slots include waiting, traveling, eating, and returning embers.
- A buried color commitment waits until matching pixels become exposed. Five waiting commitments with no path cause a loss and spend one of ten lives. A life regenerates every five minutes.
- Every accepted scrambled deal must have a winning line. A seeded solver replays a legal clearing strategy before the deal is allowed into play. Player choices can still lose.
- The whole game and every screen fit at once with no page scrolling, including compact phones. Keep iPhone Safari hardening.
- Zero external dependencies. Keep owned assets in this repo. No user-facing version numbers. No long dash punctuation. Keep JSDoc headers and plain intent comments so Relic can edit by hand.

## WHERE WE ARE

PARTIAL BUILD, December 14, 2026. The requested twelve painted-token upgrade is NOT shipped. Existing pixel forge sprites, seek palette variants and SVG find-list icons remain. Approved painted rooms from the previous pass remain. DESIGN.md wins all disagreements. Do not describe the new targets as realistic painted cutouts.

Current gameplay is b21e816cdca20669de3161f2819b8c64a082ba75, a canvas-state isolation follow-up to c16ffae823d176895aaf41fe9da103ef8be435a3. Exact source readback matches121473 characters. c16ffae source matched121448 characters both at the commit and in a fresh no-store live read. Its Pages run49444664685 succeeded. Canon partial-build entry:53d6e6d7a992b37ee19bb505c1c8a5c09eb69e92. Live fresh-load loading check only: https://thefoundationsofgaming.github.io/kindling/?level=21 .

DELIVERED: lazy per-room scene loading. Startup waits only for the unchanged shell and castle art. Entering a seek level requests only its painting, caches its promise and600x450 canvas, and shows a warm placeholder with no seek timer or hits until ready. Failed promises are evicted for Look afresh. A ticket and current-level check discard stale completion. Shell loading remains unchanged. New warm-placeholder drawing saves/restores canvas styles.

Fresh native Level1 and11 reached ready in mosaic and match3 with zero seek requests. Fresh Level21 reached ready and requested only21-hearth.jpg,426675 encoded bytes. Previously Level1 fetched all ten scene JPEGs, total4234854 bytes. Seek-only startup payload is now0 bytes for nonseek modes and426675 for Level21 instead of4234854. This is not total page transfer, physical Safari performance or a phone speed benchmark. Archival sources and token drafts are never runtime dependencies.

ASSETS AND BLOCKER. Twelve approved originals are preserved under assets/seek/token-sources/ in f457b9f19daa6427e50e8e4c010524b79d56860d, ordered Lantern, Mushroom, Moon, Key, House, Bird, Fish, Butterfly, Flower, Tree, Boat, Gem. Keyed256-pixel PNG drafts exported by the image tool were flattened onto white. Actual committed lantern alpha validation:0 transparent pixels out of40448, cornerRGBA255,255,255,255. Violet butterfly paint was also at risk from global color keying. These are failed drafts, not assets ready to use. Draft commit40e48ddb4980be51e3f33f985ed5855da007a8ab was removed from the current tree by4dffbc6b3559aff6eeb8fd0b2938c2a55a051b1c. Originals remain. No valid transparent PNG size table or per-token fringe/hole certification exists. Direct pixel processing was refused by a browser-tool pixel guard; isolated rendering flattened alpha; the Photopea native-export bridge did not return even a no-op report and its editor warned of unreliable features. Do not work around privacy guards or use opaque images as finished tokens.

VERIFIED FOR THE UNCHANGED SPRITES after lazy loading: every Level21 through30 generated twice with equal signatures. Worst visible area100 percent in every level,20 percentage points above80. Worst qualified percentages in level order:76.4706,78.1277,91.7431,75.3367,75.2679,89.3797,84.1383,74.3421,72.3906,87.8472. All meet70 percent visible plus contrast-qualified at1.5:1. Detailed per-level margins and minimum qualifying ratios are in the new canon entry. These are NOT painted-token pixel audits.

Timing simulations remain100/100 per level using m3Random(level*3127), orientation8..15s, each target14..28s plus1.5s tap and independent12 percent15..30s distraction. Timers unchanged:225,225,260,260,295,295,330,330,365,365 seconds. Assumes eventual recognition and no wrong taps. Cached Level21 reload reset found0/slips0/time225 with identical scene signature. Ten paintings decoded/painted once across explicit visits;600 extra draw calls added no decodes, paints or cached builds. Before/after painting decode10/10, painting paint10/10, wood1/1, shell1/1, seek build1/1.

Seven computed no-scroll fits passed with the nine-target Level30 list:390x844,320x568,375x667,430x932,768x1024,1280x800,844x390. Narrowest footer gap3.1145935 CSS pixels. At390x844 board x38.0859375,y67.5390625,w313.06640625,h244.10546875. Tests used isolated same-origin frames with mock storage and native startup, numeric audits and rectangles, never canvas screenshots. This new pass did not repeat the previous full pointer/slip/life/regen/zero-life/restart-confirm/persistence/transition/dialog-fit regression suite. Source preservation is not a substitute for that verification.

NEXT REQUIRED ART WORK: export true transparent cutouts and validate edges and unexpected holes, then painted target/distractor rendering and matching thumbnails, seek-only end of ink variants, no distractor class shared with requested targets, scaled-alpha hits plus10 CSS pixels forgiveness, deterministic actual-pixel80/70/1.5 findability and full regression suite. Final footprint sizes, alpha threshold, PNG byte table, painted margins and painted recognition timing are still unavailable. Never weaken thresholds or shorten timers to hide placement problems. All other modes retain their forge and ink rules. No sound, new boosters or monetization added.

Human checks still required after a real token upgrade: subjective realism, belonging, charm, readability, actual iPhone12 Pro Max Safari, safe areas, browser chrome, physical touch, memory and frame pacing. The current live link demonstrates the loading improvement, not the requested finished art upgrade.

## WHAT'S NEXT
Finish the approved painted-token build and its missing verification before describing it as delivered. Keep the completed lazy-loading improvement and do not reuse rejected opaque exports.

The genre for displayed31 through40 is the owner's future call. Keep31 through50 as forged mosaics until that decision. Await fresh-load seeking and matching-kiln feedback before tuning readability, budgets or adding new mechanics. Do not build the next genre block without a ruling.

Bellows, tongs, hammer, and lantern are coming-soon booster stubs. Monetization seams wait for the owner's go. No purchasing or monetization flow has been added.

## OPEN QUESTIONS
- Zero-life lockout is provisional until the owner rules on it.
- Difficulty tuning remains open.
- Dragon and boba repaints await approval of the castle pattern; their source pictures remain unchanged.

## POINTERS
DESIGN.md is the append-only canon and contains the full rulings. If this snapshot and DESIGN.md disagree, DESIGN.md wins. Update this living snapshot when development moves, without rewriting the historical canon.

index.html contains the inline game, styling, asset caches, startup assertions, seeded deal planner, and solver. Legacy paintings and archival originals are at the repo root; optimized seek game paintings are in assets/seek/. deal-tests.html runs the fifty-seeds-per-picture regression checks in a separate frame and restores the save afterward. The public game is served by GitHub Pages.
