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
The queue-region cleanup is live with photo-732be0a7.jpg, 1024 by 1536 pixels, 333792 bytes, directly uploaded without conversion. Git blob f405ca0d75f083e1ad3d768f70f1a0fd375cc605 matches the live asset. Both CSS and JS reference it. The four previous shells photo-9485735a.jpg, photo-3c63cf33.jpg, photo-857c60a6.jpg and photo-5ac0d105.jpg remain in the root, unreferenced. The owner's ruling "The background with those lines looks bad" and December14 "Go" authorize this plain-plank queue wall with no slat bands or coil strips. Frame, hearth, sockets, shelves, props, ivy and crimson panel remain.

Commits in order:
- 39e767fe2f888c24de0760fc46748583149327f7 preserves the exact attachment.
- f6e68461dc80903aa0a28b8ec6b08b444c6e7194 changes only the two shell image references.
- 4c7d67e4c97cbfb14262fda396bd013dd41ccecc appends the owner ruling, geometry and full regression evidence to DESIGN.md.
- This separate snapshot commit changes only WHERE WE ARE.

Manual source-pixel remeasurement finds no material drift: before and after socket centers [291,953],[400,953],[510,953],[620,953],[730,953], window [100,164,822,466], frame crop [32,125,960,530]. Manual rounded measurements are not subpixel certainty. All six 48 by 48 sprite anchors remain [20,hearthTop+22],[412,hearthTop+22],[20,hearthTop+80],[412,hearthTop+80],[20,hearthTop+140],[412,hearthTop+140]. Preserve the uniform hearth crop, resize-only holder translation, fractional cache-height compensation and quiet seam1064 wall extension. No shell structure, gameplay or dependencies changed.

At390x844 holder centers are x110.830078,152.343750,194.238281,236.132813,278.027344 at y438.218719, within0.000022 CSS pixels of mapped source anchors. Mosaic edges left38.085938,top67.539063,right351.152344,bottom311.644531 are within0.007413 pixels of the mapped window, maximum0.021135 over all seven sizes. Holder-to-queue gap37.360382 at390x844, range24.843536 to45.864990. All six sprites clear frame, mosaic, holders, queue and buttons. Arch and firebox remain clear. Source-art inspection and the new-only shell-cache composition support removal of the rejected bands; subjective composed appearance remains for the owner.

December14 live-source instrumentation passes all150 seeded deals,50 each castle/dragon/boba,50 distinct signatures each,one plan attempt maximum. All600 opening columns are pigment-pure. Actual Level4 castle dispatch with seed12345 clears in813 dispatches and6144 legal guarded bites,813 returns,zero blocked bites,won true,remaining0,lives10. All813 commitments preserve other columns;3252 live column checks are pigment-pure. All813 final bites enter return immediately. A returning0 still reserves its holder until the normal700ms return completes.

Fit with no document scrolling passes390x844,320x568,375x667,430x932,768x1024,1280x800,844x390. All35 dialog cases fit including buttons and no internal scrolling. All game buttons, holders, board and sprites stay on screen. Busy holder text3 matches remaining3 with radial pigment glow,zero child elements and no mini-chip face. Sixth rejection, loss spending once, restart cancel, fresh restart, zero-life lock, no regeneration at299999ms and one life/unlock at300000ms all pass.

Fresh-load counts: six Image constructions, one decode per each photo source. Three extra level loads and240 step/draw cycles add no Image,decode,bitmap or image-source draw work; shell/depth/ledge caches remain stable. A further240 isolated cycles use480 cached-canvas copies with zero image-source draws or new image work. Tests run in temporary same-origin frames from fetched deployed HTML with deterministic RAF instrumentation, not canvas screenshots, and are not shipped. Implementation Pages run49389644548 succeeded at https://github.com/thefoundationsofgaming/kindling/actions/runs/49389644548 .

Real iPhone12 Pro Max Safari, touch feel and subjective appearance are not verified here. The owner should open a fresh load, not an old tab, at https://thefoundationsofgaming.github.io/kindling/ .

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
