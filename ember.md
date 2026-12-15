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

Startup playtest links are live: ?level=N or ?lvl=N accepts whole decimal displayed levels 1 through 50, with level taking precedence. Missing or invalid values retain the saved level. The jump itself does not save; winning and choosing Next advances and saves normally, so the save follows the jump. No UI or mechanics changes. Implementation 7a3a94bb8063cae94a5ef7717191cbf668879f5a. Live checks: level21 seek with its five correct targets;11 match3;1 mosaic;40 forged grand Bird;50 mosaic. With saved17, plain,0,99,abc and -1 restored17;lvl21 entered seek21. Actual target taps won jumped21 and Next saved22; a separate plain load restored22. Computed no-scroll390x844 passes seek21/22,match3 11,mosaic1,40 and50. Native startup ready, no canvas screenshots or shipped test hooks. Real iPhone Safari,physical touch,safe areas and device performance still need owner eyes. Detailed ruling and evidence are appended to DESIGN.md.

Hidden object seeking is shipped for displayed levels 21 through 30, December 14, 2026. Levels 1 through 10 remain mosaic eating, 11 through 20 remain the candy-faced matching kiln, and 31 through 50 remain forged mosaic pictures. The genre for 31 through 40 is the owner's future call. DESIGN.md is authoritative over earlier sequence notes.

Implementation: 668fe46d86946b0c6bc6074be8496d83132480df. Append-only seeking canon and detailed live evidence: 6eefba2ddc0699c8ced67541f5b4cd2a7a5c82f1. A separate concurrent commit, 7a3a94bb8063cae94a5ef7717191cbf668879f5a, adds one-time startup playtest level links and is preserved, not authored by this seeking task. The tested implementation source was exactly116377 characters; that startup-only insertion brings current index.html to117086 characters without changing seeking functions. Seeking implementation Pages run49421882259 succeeded. Live: https://thefoundationsofgaming.github.io/kindling/ .

The owner chose forge-made busy scenes and a gentle timer, then ruled: "They can tap up to 5 wrong objects before they fail." Five wrong taps are forgiven, shown by five amber marks that dim. The sixth fails and spends one life. Timer expiry with treasures unfound also fails and spends one life. The shared gate prevents repeat loss charges. Found treasures never spend slips. Empty-scene taps and non-target objects do spend slips, with a soft shake, no sound. Names plus small subject icons cross off; found silhouettes receive a warm settling halo. A ten CSS-pixel radius beyond visible occupied cells supports small targets.

The seek generator extends rather than replaces the picture forge. The existing twelve authored16x14 masters, seven core inks and three stepped backgrounds create deterministic seeded collages. Forty-six background distractors, uniquely requested target subjects, and up to twenty-four accepted foreground distractors provide overlaps and same-ink camouflage. Target cells are3 or4 logical pixels; distractors2 through5. Level number times7919 seeds the scene. A retry or another player gets the same scene. Scene ownership, art and audits are cached once per seek level, never rebuilt in the draw loop.

Each target must retain at least80 percent of its occupied area visible, and at least70 percent of total occupied area both visible and contrast-qualified at1.5:1 or higher against its actual pre-target underpaint. Integer logical-pixel measurements enforce this across entire occupied cells. Weakly contrasting cells can receive a stronger core ink without changing their silhouette. Foreground additions that break either threshold are rejected, and final assertions enforce both. This is an underpaint-area guarantee, not accessibility certification or a promise of human recognition. All ten current scenes pass. Worst visible margin is0.1824 percentage points at24; worst qualified-area margin is1.4552 points at28; minimum accepted contrast is1.5031413353:1. Detailed per-level tables are in DESIGN.md.

Beginner definitions:

| Levels | Targets each | Ember time each |
| --- | --- | --- |
| 21,22 | 5 | 225 seconds |
| 23,24 | 6 | 260 seconds |
| 25,26 | 7 | 295 seconds |
| 27,28 | 8 | 330 seconds |
| 29,30 | 9 | 365 seconds |

Timer fairness is tuned by simulation, not guaranteed like mosaic deals. One hundred timing samples per level assume8 to15 seconds orientation,14 to28 seconds search per target plus1.5 seconds to tap, with12 percent chance per target of another15 to30 seconds distraction. This simple solver assumes eventual recognition and no wrong taps. Initial150 to250 second timers produced level21 through30 pass counts74,81,71,64,76,65,79,72,74,68 out of100. Final225 to365 second timers gave100/100 at every level. These are model rates, not measured human success rates. The timer uses real elapsed time independent of3x, pausing behind dialogs and when hidden;3x still speeds animation.

The existing lives maximum10, one-life losses, timestamp regen at300000ms and zero-life lock remain shared. Seek again has a warm cancel/reset confirmation and keeps the seeded scene. Loss retry does the same. Reload restores the saved current level but starts a fresh attempt, resetting finds, slips and timer; attempt state is not persisted, intentionally matching current save granularity. Level20 introduces seeking;level30 introduces mosaic31. Settings, credits, whole-run warm restart and coming-soon boosters are untouched. Shell photo, geometry, forgePicture, mosaic queue and matching mechanics/rendering remain unchanged.

Deployed-source tests used temporary same-origin frames, isolated storage and test-only hooks, never shipped. Scripted pointer taps on all targets at21 and30 found exactly one each, updated the list and won only on the last, with one win each. Actual non-target and empty taps found nothing and spent slips. Five slips do not fail;the sixth charges exactly one life and later taps cannot charge more. Timeout twice charges once. Found repeats are harmless. Lock, regen at300000 but not299999ms, same-scene retry, warm cancel/reset, both transitions, independent timer speed and settings pause pass. A native-RAF new document restored saved25 with identical scene, zero finds/slips and ready startup. At390x844 all five tested target centers hit the board;9 CSS pixels beyond a target edge is accepted and11 rejected.

All seven fit sizes pass no document scrolling and in-bounds scene/list/timer/retry/text:390x844,320x568,375x667,430x932,768x1024,1280x800,844x390. All42 dialog cases fit without internal overflow. The landscape list clears the footer by3.1146 CSS pixels. Across600 step/draw calls, scene/art identities and ten scene builds remain stable;wood paints1 and shell paints1 stay unchanged;all seven matching tile identities stay unchanged. Test-only Image.decode instrumentation counted each of six art sources once and no further decodes through all seek levels and600 further frames. Source review finds no per-frame scene cloning, but no physical-device heap or frame-time benchmark is claimed.

Earlier match-3 candy renderer42743b3ad3c202f8e201e78512b64ff73aa01d37 and optical-inset eb0852c0a923f660e7b625fc975e2a6ed27d26cc remain unchanged by this slice. Its mechanics and the original picture forge are preserved; their fuller prior evidence remains in DESIGN.md rather than duplicated here.

Fresh-load human checks still needed: crafted charm, camouflage balance, subject readability, color-vision accessibility, actual iPhone12 Pro Max Safari touch/safe-area/browser-chrome behavior and real-device performance. Native physical touch was not simulated by trusted hardware. No canvas screenshots were used. Retest from a fresh load, not an old tab.

## WHAT'S NEXT
The genre for displayed31 through40 is the owner's future call. Keep31 through50 as forged mosaics until that decision. Await fresh-load seeking and matching-kiln feedback before tuning readability, budgets or adding new mechanics. Do not build the next genre block without a ruling.

Bellows, tongs, hammer, and lantern are coming-soon booster stubs. Monetization seams wait for the owner's go. No purchasing or monetization flow has been added.

## OPEN QUESTIONS
- Zero-life lockout is provisional until the owner rules on it.
- Difficulty tuning remains open.
- Dragon and boba repaints await approval of the castle pattern; their source pictures remain unchanged.

## POINTERS
DESIGN.md is the append-only canon and contains the full rulings. If this snapshot and DESIGN.md disagree, DESIGN.md wins. Update this living snapshot when development moves, without rewriting the historical canon.

index.html contains the inline game, styling, asset caches, startup assertions, seeded deal planner, and solver. The painted images are committed at the repo root. deal-tests.html runs the fifty-seeds-per-picture regression checks in a separate frame and restores the save afterward. The public game is served by GitHub Pages.
