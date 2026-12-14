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
Mosaic cubes are fewer and larger under the owner's December14,2026 ruling. Implementation d30c5d7956b675c08896f632d4e2b48fcfcb5b98 changes only index.html. Canon9aa6f06f88a21cacf23ef215a1e1e862171c89c2 appends the ruling and live evidence; append-only clarification b61c609828ebbf5ae4fea8a9dd1fae8145d21c27 fixes fixture indexing and iteration wording. This separate snapshot commit changes only WHERE WE ARE. The prior narrower-chip/mixed-queue pass and its snapshot0762b3c85fa9008852692282eee1f8ea486b951c landed before this edit.

Castle changes from96x64,6144 consumable cubes to75x50,3750 cubes,38.964844 percent fewer. Dragon changes from nominal48x32,928 occupied cubes to38x25,573 cubes,38.254310 percent fewer. Boba changes from nominal48x32,704 occupied cubes to38x25,431 cubes,38.778409 percent fewer. Transparent wood is not consumable. At390x844 castle cell pitch grows from3.261108x3.814148 to4.174219x4.882109 CSS pixels,28 percent on both axes. Dragon/boba pitch grows from6.522217x7.628296 to8.238590x9.764219,26.315789 percent wider and28 percent taller. These are grid bounds including existing tile separation.

coarsePicture uses destination-center nearest sampling of the unchanged source palette rows. Castle retains its96x64 source composition and all seven inks at75x50. The two24x16 drawings sample directly at38x25 instead of doubling to48x32. They remain finer than their hand-defined sources, preserving source silhouette cells, straw and pearls without blending colors. Both retain six source pigment indices and wood. Source pictures are not repainted. Subjective recognition, charm and small castle detail still need the owner's eyes. JSDoc and inline comments explain the two grid-size knobs.

Chip counts derive from actual connected cells after sampling. Castle/dragon/boba load554/27/32 tokens whose budgets cover3750/573/431 cubes. Startup connectivity, ownership and supply assertions remain active. Existing tier bands and all beginner assignments remain; dormant easy/medium/high/extreme data is unchanged. The planner simulates the new exposed pigment supply; mixed lanes preserve a winning witness subsequence and solveDeal replays front-only selection and every legal bite. COLOR-TWIN, COLOR+EXPOSURE, five slots, four independent columns, busy-holder glow/count, tile bevels and travel/eating/return behavior are unchanged.

The sibling chip width at390x844 remains51.708229 CSS pixels with height39.676270. Widths at320x568,375x667,430x932,768x1024,1280x800,844x390 remain48.025902,54.182014,56.969398,64.095520,71.013550,48.029846. Existing tiny landscape height5.149994 is unchanged, not certified finger-comfortable. Mixed first-five queue colors, level-seeded reproducibility and exact core inks remain. photo-732be0a7.jpg, shell DOM, painting mappings, holder anchors and six sprite mappings are untouched. No dependencies were added.

Implementation Pages run49396707329 succeeded. Fresh deployed HTML matches the implementation. Temporary isolated-save same-origin fixtures, computed layout and deterministic stepping, not canvas screenshots, pass all150 explicit seeds plus150 default level deals,50 per picture in each set. Each picture has50 distinct signatures in each set, repeatable seed12345, maximum one attempt, and all600 opening level-deal columns mix pigments within five visible chips.

Actual Level4 castle seed12345 clears through554 dispatches,3750 guarded legal bites,zero blocked bites,554 immediate final-bite returns,remaining0,won true,lives10. All554 dispatches preserve other lanes,1662 nonselected-column equality checks within2216 lane iterations. All3750 tile erasures occur and the win dialog opens. Returning0 still reserves its holder through the return. Busy text1 equals remaining1 and pigment#f87c97; radial glow and zero child elements remain.

All seven listed sizes have zero page scrolling, all game buttons/holders/board/sprites on screen and all four top chips center-hit-testable. All35 dialogs fit with buttons inside and no internal scrolling. At390x844 mosaic edges remain[38.085938,67.539063,351.152344,311.644531], matching all four mapped painted-window edges within0.007413 CSS pixels, maximum0.021135 across seven sizes. Logical picture remains[0,0,600,450]. Controlled fixtures pass sixth rejection, one-time loss charge, restart cancel preserving saved index17 (displayed Level18) and four lives, confirmed reset clearing level save and restoring Level1/ten lives, zero-life dispatch lock, no life at299999ms and exactly one life/unlock at300000ms. A storage-enumeration mismatch was fixed in the test fixture only.

Fresh-load instruments count six Image constructions and exactly one decode of each owned photo source. Three further level loads add no Image/decode work. Across240 isolated step/draw cycles:480 cached-canvas copies,zero HTMLImageElement draws,zero new Image/decode operations,zero bitmap calls,unchanged shell/depth counters7/28 after seven viewport paints. Instruments are not shipped.

Not verified: subjective subject recognition, charm, lit/shaded treatment, actual iPhone12 Pro Max Safari, browser chrome/safe areas, touch comfort or real-device performance. Retest a fresh load, not an old tab: https://thefoundationsofgaming.github.io/kindling/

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
