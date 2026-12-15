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

Painted seeking upgrade shipped December 14, 2026, following Relic's request "Let's make the images better quickly like realistic looking scenes" and choice "A" for real painted assets. Displayed levels 21 through 30 only. Other modes and shared gameplay are byte-for-byte unchanged apart from loading and read-only instrumentation. DESIGN.md wins all disagreements.

Current gameplay commit: 227a3ef55f9d6bf0416601a342ad3c1759a8bd74. Originals: 2d8ffae14ac93b2b71c0709df13c4a2e3a6d33f0. Game assets: e1c21b13141bae039692e6720f65d1c6f47ad316. Appended painted-art canon and detailed evidence: 395fb5cc2939eb854be0f90c7ba94628d0680143. Exact committed and fresh deployed index.html matched 119537 characters. Pages run 49437337819 succeeded. Live fresh-load playtest: https://thefoundationsofgaming.github.io/kindling/?level=21 . Startup links ?level=N and ?lvl=N remain unchanged for displayed levels 1 through 50; invalid values retain the save, and only normal Next advancement saves.

The ten backgrounds in order are hearth21, workshop22, moonlit garden23, dusk boathouse24, library25, pantry26, harbor27, dawn forest28, attic29, candlelit great hall30. Game files are assets/seek/21-hearth.jpg through 30-great-hall.jpg with descriptive intervening filenames. All ten original 1448x1086 JPEGs are preserved at root; 1200x900 game JPEG renditions are each below500KB. Game asset payload totals4,234,854 bytes, about4.23MB. Archival originals add6,328,797 repository bytes but are not loaded by the game. Existing shell photo-732be0a7.jpg remains at root untouched. All ten game paintings currently load eagerly at startup, each decoding once and being center-cover-fitted into a cached600x450 canvas. Transfer alone is roughly3.4 seconds at10Mbps before existing art, latency and decoding. This is an estimate, not a physical-phone benchmark; lazy loading remains a possible future improvement.

Targets and distractors now share crafted tokens. Authored16x14 subject contours, role/core-ink assignment and local stronger-ink fallback remain. One warm whole-silhouette soft shadow, inward cream top glint and umber bottom/right rim give shallow lift. No white outlines. The actual rendered beveled face is audited against the painting and earlier tokens beneath it and four neighbouring samples two logical pixels away. At least80 percent occupied area remains visible and70 percent remains visible plus contrast-qualified at1.5:1. Seeded placement search rejects failures without lowering either floor; foreground art avoids a target shadow moat. Every level placed, maximum5 attempts for one target. Independent regeneration twice gave identical painting/placement/ink signatures per level. All targets are100 percent visible,20 percentage points above the floor.

| Level | Worst qualified % | Margin over70, percentage points | Minimum qualifying contrast | Timer seconds | Timing wins |
| --- | --- | --- | --- | --- | --- |
| 21 | 76.4706 | 6.4706 | 1.5023080500 | 225 | 100/100 |
| 22 | 78.1277 | 8.1277 | 1.5002527803 | 225 | 100/100 |
| 23 | 91.7431 | 21.7431 | 1.5031413353 | 260 | 100/100 |
| 24 | 75.3367 | 5.3367 | 1.5002527803 | 260 | 100/100 |
| 25 | 75.2679 | 5.2679 | 1.5002527803 | 295 | 100/100 |
| 26 | 89.3797 | 19.3797 | 1.5003114895 | 295 | 100/100 |
| 27 | 84.1383 | 14.1383 | 1.5008914044 | 330 | 100/100 |
| 28 | 74.3421 | 4.3421 | 1.5003874046 | 330 | 100/100 |
| 29 | 72.3906 | 2.3906 | 1.5002527803 | 365 | 100/100 |
| 30 | 87.8472 | 17.8472 | 1.5024618753 | 365 | 100/100 |

Timers and target counts remain:21/22 five targets225s;23/24 six260s;25/26 seven295s;27/28 eight330s;29/30 nine365s. No timer changed. Timing simulation repeated100 samples per level using m3Random(level*3127), orientation uniform8..15s, target search14..28s plus1.5s tap, and12 percent independent chance per target of15..30s distraction. It assumes eventual recognition and no wrong taps. All1000 samples pass; this is not a real-player or visual-busyness measurement.

Verified on the exact deployed source with temporary isolated-storage frames and non-shipped test hooks, never canvas screenshots: actual PointerEvent target taps won21 and30, finding exactly one each, no slips/life loss. A visible distractor costs one slip and finds nothing. Five wrong taps retain ten lives; the sixth spends exactly one, subsequent taps cannot charge again. Repeated timeout charges once; found repeats are harmless. Zero-life lock and regen0 at299999ms,1 at300000ms pass. Warm cancel preserves finds; confirm resets finds/slips/time with identical scene. At3x1000ms still consumes1000ms; settings pauses. Greedy match3 Level20 won after54 swaps, then real Next entered seek21. Target taps won30, then Next entered forged mosaic31 with3750 cells. Winning24 and Next saved internal24; a fresh native-RAF document restored displayed25 with the identical library scene and reset finds/slips. A separate native ?level=21 load reached ready with its painted scene and shell paint1.

All seven computed no-scroll fits pass:390x844,320x568,375x667,430x932,768x1024,1280x800,844x390. The nine-target list fits with at least3.1146 CSS pixels before the footer. All42 dialog bounds/overflow checks pass. At390x844 the board is x38.0859375,y67.5390625,w313.06640625,h244.10546875. Ten scene identities and builds remain stable across600 step/draw calls; seek decodes/paints remain10/10. Existing wood paint1 and shell paints8 after viewport resizing remain unchanged through those600 draws. Independent native Image.decode instrumentation counted each of sixteen existing-plus-new image sources exactly once. All seven match3 face identities remain stable; Level11 greedy win still uses21 swaps,31 moves left,6 cascades. Mosaic Level1 still dispatches and eats30 cells,3750 to3720. The entire non-seek source is identical after removing the scoped seek block/loader/snapshot insertion.

Five-slips/sixth-fails, one-life losses, ten-life cap, five-minute regen, zero-life lock, restart confirmations, find list, found glow, transitions, saved-level persistence, jump links, fit law, no sound and stub boosters remain intact. Attempt progress intentionally does not persist. Levels1 through10 stay mosaic,11 through20 matching,31 through50 forged mosaics. The genre for31 through40 awaits the owner.

Open human checks: whether the tokens belong in the paintings, crafted charm, meaningful search challenge, subject readability and small-target comfort, color-vision accessibility, actual iPhone12 Pro Max Safari, safe areas/browser chrome, physical touch, mobile load feel, memory and frame pacing. Retest from a fresh load, not an old tab. No new sound, boosters or monetization were added. Detailed original and game sizes, per-level contrast/area evidence, solver slowest times and implementation history are in DESIGN.md.

## WHAT'S NEXT
The genre for displayed31 through40 is the owner's future call. Keep31 through50 as forged mosaics until that decision. Await fresh-load seeking and matching-kiln feedback before tuning readability, budgets or adding new mechanics. Do not build the next genre block without a ruling.

Bellows, tongs, hammer, and lantern are coming-soon booster stubs. Monetization seams wait for the owner's go. No purchasing or monetization flow has been added.

## OPEN QUESTIONS
- Zero-life lockout is provisional until the owner rules on it.
- Difficulty tuning remains open.
- Dragon and boba repaints await approval of the castle pattern; their source pictures remain unchanged.

## POINTERS
DESIGN.md is the append-only canon and contains the full rulings. If this snapshot and DESIGN.md disagree, DESIGN.md wins. Update this living snapshot when development moves, without rewriting the historical canon.

index.html contains the inline game, styling, asset caches, startup assertions, seeded deal planner, and solver. Legacy paintings and archival originals are at the repo root; optimized seek game paintings are in assets/seek/. deal-tests.html runs the fifty-seeds-per-picture regression checks in a separate frame and restores the save afterward. The public game is served by GitHub Pages.
