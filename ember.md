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

RUNTIME CUTOUT BUILD, December 14, 2026. Seek levels 21 through 30 now use eleven approved painted token cutouts and matching thumbnails. Bird deliberately remains its authored forge sprite because strict validation finds five unexpected enclosed holes. Do not describe this as twelve painted subjects. DESIGN.md wins all disagreements. Mosaic, match-3, forged pictures, shell art and the ten approved room paintings remain unchanged.

Gameplay commit: 754dd8af042193d70b1b9562ab19f5d61d409259. Exact committed and no-store live source readbacks match 124938 characters. Append-only canon evidence: 725782e849704f01b7f1f33a415ce550c42e46d1. Fresh-load link, not an old tab: https://thefoundationsofgaming.github.io/kindling/?level=21 .

METHOD. The game lazily loads all twelve approved magenta-background JPEG sources only upon first seek entry, alongside that room's one painting. No PNG exports or external dependencies. The earlier PNG tool flattened alpha onto white; failed drafts remain removed and originals remain unchanged. Downscale longest side to 256; Euclidean RGB distance from FF00FF at most 60 becomes transparent, 60..120 is a linear alpha ramp and at least 120 is opaque. Despill affects semi-transparent edge pixels only. Crop alpha-at-least-128 bounds plus one pixel. Decode and key once, cache canvases for scenes and list thumbnails.

VALIDATION. No token has an alpha-above-32 near-magenta survivor within RGB distance 60. No protected interior pixel, defined by a full 3x3 source neighbourhood at distance at least 120, is lost. All twelve have one occupied component with main fraction 1.0. Transparent components without an original key-core pixel are unexpected holes. Bird has five and uses the original 16x14 sprite instead; all other subjects have zero. Butterfly retains all 13095 violet samples and all 20551 protected interior samples. Full per-subject occupied/interior/hole/violet counts and filenames are in canon. Do not weaken the hole check or silently swap Bird to its rejected cutout.

SEEK-ONLY MATERIAL RULE. Painted subjects keep their painted colors, ending seek core-ink variants. Every other mode keeps its canonical forge and ink law. Targets and distractors use the same per-subject cached material, soft brown shadow and no white outlines. Matching thumbnails keep subject names. Source mapping follows actual forge order Bird, Fish, Butterfly, Flower, Tree, Mushroom, Lantern, Key, Boat, House, Moon, Gem. No distractor shares a class with ANY requested target, verified in every seek scene.

FOOTPRINT TRADEOFF. Garden placement could not honestly meet contrast using only the previous larger target boxes. Target boxes now range 32..64 by 28..56 logical pixels, proportionally fitting the art, instead of starting at 48x42. Distractors remain 32..80 by 28..70. Hard-to-place subjects go first, with seeded uniform coordinates, a 12-pixel target moat and up to 5000 tries; actual maximum in the final audit is 502. Small-target comfort needs owner eyes. Thresholds are unchanged: at least 80 percent occupied area visible and at least 70 percent visible plus contrast-qualified at 1.5:1 against actual underpaint and its four two-pixel neighbours. Hits use scaled alpha-at-least-128 occupied samples, converted from logical to CSS distance, plus 10 CSS pixels of Euclidean forgiveness.

FINDABILITY. All ten levels independently regenerated twice with identical signatures. Every worst visible fraction is 100 percent, a 20-point margin. Final worst qualified percentages for levels 21..30: 70.467836,72.663551,71.637427,71.061844,70.230608,70.519556,70.794393,70.941558,70.091623,71.028037. Narrowest margin over 70 is 0.091623 percentage points at 29, not an average. These are final painted-token plus explicit Bird-fallback pixel measurements, not the earlier sprite audit. Canon holds each minimum qualifying contrast ratio and attempt count.

TIMING. All 100/100 samples pass in every level using m3Random(level*3127), orientation 8..15s, per-target search 14..28s plus 1.5s tap and independent 12 percent chance of 15..30s distraction. Timers remain 225,225,260,260,295,295,330,330,365,365 seconds, none shortened or lengthened. This assumes eventual recognition and no wrong taps, not a human recognition guarantee.

LOADING. Fully ready fresh native level 1 and 11 fetch zero /assets/seek/ resources and decode zero tokens. Fresh 21 fetches only 21-hearth.jpg plus twelve token source JPEGs, with room cache [21]. Token encoded bodies total 3679748 bytes; the room is 426675; seek-only Level 21 payload is 4106423. Bird's rejected source still loads for validation and remains in that cost. These are encoded asset sizes, not total page size or measured cold-network transfer; observed transferSize was zero from cache. Shell loading and center-cover room behavior are unchanged. A one-second readiness gate verified warm placeholder, seek null, inert taps and no clock/life spend, followed by zero finds/slips and all 225 seconds. Cached loads and 600 more draws leave decodes/builds unchanged: tokens 12/12, token builds 12/12, room decodes 10/10, room paints 10/10, shell 1/1, wood 1/1.

GAMEPLAY VERIFIED. Actual pointer events at every target in all ten levels each find exactly one object; every scene wins with zero slips and ten lives. Distractor spends one slip and finds nothing. Five slips preserve ten lives; sixth spends exactly one, seventh spends no more. Zero-life lock blocks finds/slips. Regen returns 0 at 299999ms and 1 at 300000ms. Restart cancel preserves a find; confirm resets finds/slips/timer with the identical scene. Timer remains wall-clock at 3x and pauses for settings; two expiry ticks spend one life total. A real 54-legal-swap win of 20 followed by Next enters 21 and saves internal 20; target taps win 30 and Next enters mosaic 31 with 3750 edible cells and saved internal 30. A new isolated saved-level document restores 25 with zero finds/slips, 295 seconds and identical signature. Mosaic 1 and match-3 11 spot checks pass. Query jumps 1,11,21 work in native documents. No sound, real boosters or monetization added.

FIT VERIFIED. Nine-target Level 30 list and document fit with no scrolling at exactly 390x844,320x568,375x667,430x932,768x1024,1280x800,844x390. Narrowest list/footer gap is 9.614594 CSS pixels. Restart, settings, loss, win and zero-life dialog rectangles fit at all seven sizes. Board at 390x844 remains x38.0859375,y67.5390625,w313.06640625,h244.10546875. Checks use numeric in-game instrumentation and computed rectangles, never canvas screenshots. Tests run from deployed source with native RAF, temporary closure hooks and isolated mock storage; no solve shortcut ships and owner progress is not used for the regression state.

HISTORY AND REMAINING HUMAN CHECKS. The first two task commits exposed web-editor duplication; a repair commit was then caught with wrong subject mapping and a strict placement failure. Final 754dd8a corrects those issues and is the only source for the results above. Complete SHA order and evidence are in canon. The owner still needs fresh-load eyes for subjective realism, belonging, charm, recognition challenge, smaller-target comfort, physical touch, actual iPhone 12 Pro Max Safari, browser chrome, safe areas, memory and frame pacing. Bird needs a new painting or an explicit future studio decision; do not loosen validation to conceal its rejection.

## WHAT'S NEXT
Fresh-load retest the eleven painted seek subjects and explicit Bird sprite fallback. Have Bird repainted before attempting to replace its safe fallback. Keep strict validation, lazy loading and the completed gameplay guarantees; do not reuse rejected opaque exports.

The genre for displayed31 through40 is the owner's future call. Keep31 through50 as forged mosaics until that decision. Await fresh-load seeking and matching-kiln feedback before tuning readability, budgets or adding new mechanics. Do not build the next genre block without a ruling.

Bellows, tongs, hammer, and lantern are coming-soon booster stubs. Monetization seams wait for the owner's go. No purchasing or monetization flow has been added.

## OPEN QUESTIONS
- Zero-life lockout is provisional until the owner rules on it.
- Difficulty tuning remains open.
- Dragon and boba repaints await approval of the castle pattern; their source pictures remain unchanged.

## POINTERS
DESIGN.md is the append-only canon and contains the full rulings. If this snapshot and DESIGN.md disagree, DESIGN.md wins. Update this living snapshot when development moves, without rewriting the historical canon.

index.html contains the inline game, styling, asset caches, startup assertions, seeded deal planner, and solver. Legacy paintings and archival originals are at the repo root; optimized seek game paintings are in assets/seek/. deal-tests.html runs the fifty-seeds-per-picture regression checks in a separate frame and restores the save afterward. The public game is served by GitHub Pages.
