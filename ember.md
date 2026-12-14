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
The touch-up workshop is live with photo-5ac0d105.jpg, 1024 by 1536 pixels, 327653 bytes, preserved by direct upload without conversion. Git blob83861321ecba1e76baeb3527a71fae571a7fa6e6. Both CSS and JS use it. photo-9485735a.jpg, photo-3c63cf33.jpg and photo-857c60a6.jpg remain in the root, unreferenced. The shell DOM, resize-only cache and radial pigment glow/count holders are preserved. No mini-chip holder renderer was imported.

This touch-up pass commits in order:
- 206b44cea76986a8826bf2540cd31a43d00351ab: preserve the exact new painting.
- 9151b25f5620c62c832dc1e2b11fbcf16d619d80: wire both references, remap holders, full mosaic window and six wall sprites, enter return immediately on the last legal bite.
- aebab8434ebc7c53f8f712f92eb09b2595401322: append full geometry and live regression evidence to DESIGN.md without rewriting earlier canon.
- This separate snapshot commit changes only WHERE WE ARE.

Manual native-pixel socket centers change from [284,954],[398,954],[512,954],[626,954],[740,954] to [291,953],[400,953],[510,953],[620,953],[730,953]. Keep the existing hearth crop [180,655,664,405] to [84.375,hearthTop,311.25,189.84375], uniform480/1024 scale and fractional cache-height compensation. At390x844 holder centers are x110.830078,152.343750,194.238281,236.132813,278.027344 at y438.218719, within0.001 CSS pixel of mapped painted centers. That precision does not imply subpixel certainty about manually measured art.

The inner window is source [100,164,822,466]. Through the preserved frame crop it maps to x46.875,y58+39*(hearthTop-58)/530,width385.3125,height466*(hearthTop-58)/530, with cache-height compensation on y and height. PICTURE now fills [0,0,600,450], eliminating the prior internal side and bottom bands. At390x844 canvas edges are left38.085938,top67.539063,right351.152344,bottom311.644531, within0.008 CSS pixel of the mapping. All-size maximum rounding is0.022. The new artwork has no tan/blue-coil strip in its window; the earlier screenshot strip's exact origin is not conclusively identified. The canvas is bounded and neighboring sprites are below the frame.

Six48 by48 logical sprite boxes use top-left anchors [20,hearthTop+22],[412,hearthTop+22],[20,hearthTop+80],[412,hearthTop+80],[20,hearthTop+140],[412,hearthTop+140]. They clear the frame, mosaic, holders, queues and buttons across every tested viewport. The arch and full firebox remain unobstructed. Holders clear the queue container by37.360382 CSS pixels at390x844, range24.843536 through45.864990 across all sizes, and are above the painted cabinet.

A busy holder0 is legitimate only while returning: no pixels remain to eat, but canon reserves the slot until return through the kiln. The final bite now enters return immediately rather than waiting another85ms tick. The existing700ms return and normal slot freeing remain. Actual play observed0 in return and holder30 matching remaining30 with the unchanged radial pigment glow.

Live instrumentation on December14,2026, not canvas screenshots: all150 seeded deals pass,50 each castle/dragon/boba using seeds1 through50,50 distinct signatures each,maximum one accepted-plan attempt. A full Level4 castle clear through actual dispatch with seed12345 gives813 dispatches,6144 guarded legal bites,813 commitment and arrival checks,zero blocked bites,813 returns,won true,remaining0 and10 lives. All visible column runs are pigment-pure.

Fit passes390x844,320x568,375x667,430x932,768x1024,1280x800,844x390. Scroll dimensions equal each viewport; all six sprites are on screen and clear frame/controls. All35 dialog cases fit with buttons and no internal scrolling. Controlled fixtures pass restart cancel, fresh restart, loss spending once, sixth rejection, zero-life dispatch lock, no regeneration at299999ms and one life/unlock at300000ms.

Fresh-load instruments record six Image constructions and exactly one decode per source. Resource Timing lists each photo once. Three extra level loads and240 step/draw cycles preserve image/decode counts and cache counters shell1,depth28,ledge1. A further240 cycles use480 cached-canvas copies and zero HTMLImageElement drawImage inputs, with no new Image/decode/bitmap work. No external dependencies were added. Implementation Pages run49387151132 succeeded and the new source was read live.

Not verified: subjective appearance, exact painted-edge perfection, physical iPhone12ProMax Safari, browser chrome/safe areas, touch comfort or on-device performance. The owner remains the visual judge. Retest with a fresh load, not an old tab: https://thefoundationsofgaming.github.io/kindling/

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
