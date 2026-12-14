# Kindling development snapshot

## WHAT THIS IS
Kindling is a painted storybook puzzle about little embers eating a picture, one exposed matching-color block at a time. The workshop is warm wood, glowing glass chips, and a friendly fire.

Designed and Made by Relic & Ember Studios.

## THE LAWS THAT HOLD
- Picture pieces are cardinal-connected and contain one pigment. Every picture pixel belongs to exactly one piece, with full coverage. Startup assertions enforce connectivity and ownership.
- Color plus exposure is the whole eating law. A chip is a color and number budget, never wired to a particular picture piece. Any matching pixel may be eaten only when it touches open space on a cardinal edge. Check at commitment, arrival, and before every bite.
- Four independent queue columns advance vertically only in the selected column. Five committed slots include waiting, traveling, eating, and returning embers.
- A buried color commitment waits until matching pixels become exposed. Five waiting commitments with no path cause a loss and spend one of ten lives. A life regenerates every five minutes.
- Every accepted scrambled deal must have a winning line. A seeded solver replays a legal clearing strategy before the deal is allowed into play. Player choices can still lose.
- The whole game and every screen fit at once with no page scrolling, including compact phones. Keep iPhone Safari hardening.
- Zero external dependencies. Keep owned assets in this repo. No user-facing version numbers. No long dash punctuation. Keep JSDoc headers and plain intent comments so Relic can edit by hand.

## WHERE WE ARE
The queue is narrower and mixed-color per level. Implementation15900f84a4587bd42118748c26035cec1d3b9e31 changes index.html. Canon appendix39cba524f1daaecc2723ae77e370ef139520869a records the owner's December14,2026 overrule of column pigment purity and full live evidence. This separate snapshot commit changes only WHERE WE ARE.

At390x844 chip width is51.708229 CSS pixels, previously64.638458, with height unchanged39.676270. The outer queue moves inward from x39 to58.5, and its right edge from350.995361 to331.489624. Width is independent of vertical scale and uses a48.03px requested floor to remain at least48px after rounding. Four lanes stay evenly spaced and centered. Widths at320x568,375x667,430x932,768x1024,1280x800,844x390 are48.025902,54.182014,56.969398,64.095520,71.013550,48.029846. Existing small heights, especially5.149994px in landscape, are unchanged, not certified as finger-comfortable.

The planner seeded-randomly picks reachable pigment budgets. Balanced mixed lanes preserve its legal winning witness as a subsequence in each column. solveDeal validates the front rule and every matching exposed bite before publishing a deal. Only that column advances. First five chips are visible regardless of pigment. Level number seeds reproducible arrangements, differing between levels, rather than fresh unseeded retries. COLOR-TWIN, COLOR+EXPOSURE, five committed slots and eating/return mechanics are unchanged. The exact seven core inks remain. Native castle uses seven base inks; dragon/boba use six. No unmatched blue supply or picture recoloring is introduced. All currently active maps were and remain beginner; dormant easy/medium/high/extreme budget and depth parameters remain data-driven. No existing tier caps color count.

photo-732be0a7.jpg remains the shell source. Shell DOM, painting mappings, socket anchors, mosaic window and six sprite mappings are untouched. Busy holders retain radial pigment glow and remaining count, no mini-chip face. Top chips glow; deeper chips keep their own dimmed embossed pigment treatment. No dependencies were added.

Live Pages run49392123468 succeeded. Temporary computed-layout and main-world instrumentation, not canvas screenshots, verifies150 default levels,50 per picture, all solver-pass, all columns mixed,50 distinct supplies per picture. Another150 explicit seeds also pass. Levels1 through9 reproduce on repeated load. Level4 castle,seed12345,clears through813 actual dispatches and6144 legal bites,zero blocked,813 commitment/arrival checks,813 immediate final-bite returns,zero pixels left,won true and10 lives. Other columns never shift. Busy holder text1 matches pigment-red remaining1.

All seven target sizes have no page scrolling, enabled center-hit top chips and queue/sprite nonintersection. All35 dialogs fit with buttons and no internal scrolling. Restart cancel/reset, sixth rejection, deadlock charging one life once, zero-life dispatch lock and five-minute regeneration boundary fixtures pass. Fresh load constructs six Images and decodes each source once. Across240 extra step/draw cycles there are zero new Image/decode/bitmap operations, zero HTMLImageElement draws,480 cached-canvas copies and unchanged shell/depth counters7/28 after seven viewport paints. Counts remain six Images and one decode each after150 more level loads.

Not verified: subjective composition, painted-edge visual perfection, physical iPhone12 Pro Max Safari, browser chrome/safe areas, touch comfort or real-device performance. Retest with a fresh load, not an old tab: https://thefoundationsofgaming.github.io/kindling/

## WHAT'S NEXT
The intended fifty-level arc is ten Ember Feast, ten match-3, five hidden object, then that sequence again. Only Ember Feast is implemented. Match-3 and hidden object still need building; do not pretend the rotation exists yet.

Bellows, tongs, hammer, and lantern are coming-soon booster stubs. Monetization seams wait for the owner's go. No purchasing or monetization flow has been added.

## OPEN QUESTIONS
- Zero-life lockout is provisional until the owner rules on it.
- Difficulty tuning remains open.
- Dragon and boba repaints await approval of the castle pattern; their source pictures remain unchanged.

## POINTERS
DESIGN.md is the append-only canon and contains the full rulings. If this snapshot and DESIGN.md disagree, DESIGN.md wins. Update this living snapshot when development moves, without rewriting the historical canon.

index.html contains the inline game, styling, asset caches, startup assertions, seeded deal planner, and solver. The painted images are committed at the repo root. deal-tests.html runs the fifty-seeds-per-picture regression checks in a separate frame and restores the save afterward. The public game is served by GitHub Pages.
