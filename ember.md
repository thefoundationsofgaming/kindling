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
The owner selected A, the picture forge, under the December 14, 2026 ruling: "we need 1000s of different image types so no levels design repeats". The engine and twelve authored pixel subjects are live. This is combinatorial variety from authored art, not thousands of separately authored subjects or procedural noise. Subject library growth is later work.

Implementation commits, in order: d5050deac16137ea4c3b2769137c5bd1076542c0 adds the forge; 6943f50b939b4b07406990cc77f6f5912032db62 gives grand and quick independent ordinals so every subject appears at both sizes. Append-only canon commit88fca7447fb156c46d2cbc805a5f67abb54cb339 records the ruling, studio decisions, mapping and verification. Pages run49405770670 succeeded. Commit-specific source readback and fresh live source match the intended87900 characters exactly by readback and hash.

Subjects: Bird, Fish, Butterfly, Flower, Tree, Mushroom, Lantern, Key, Boat, House, Moon and Gem. Each is a hand-authored16x14 master with three inks and transparent supporting cells. Center sampling emits24x20 subjects on38x25 quick grids and48x40 subjects on75x50 grand grids. Nine placements,mirroring,seven core ink assignments and three broad authored background profiles provide composition variety. Existing cached glossy face indices remain shared with the unchanged queue faces. Each generated quick picture has950 edible cells; each grand has3750.

Displayed Levels1,2,3 keep the original castle,dragon,boba art and pigments:75x50/3750,38x25/573,38x25/431. From Level4,N is grand when(N-1)%3 is zero,otherwise quick. This preserves the existing grand,quick,quick rhythm. The intended fifty-level genre arc below remains future work,not an implemented rotation. Tier data and all five tier definitions remain unchanged. Temporary fixtures also solver-pass both classes at beginner,easy,medium,high and extreme.

Class-specific ordinal times7919 modulo3265920 selects subject,position,mirror,palette and background with integer arithmetic. Signature JSON is[sizeClass,subjectIndex,x,y,mirror,paletteArray,backgroundIndex]. Fresh deployed-source audit of Levels4..1003 gives1000 distinct signatures and1000 distinct complete grids,zero collisions,334 grand and666 quick,all twelve subjects in each class. All seven pigments are present. Minimum supply30; tiny-pigment exceptions0/1000 forged pictures. Original approved whole-pigment exceptions remain dragon9,9,9 and boba2,8,9; chip cap30 and minimum10 otherwise hold.

Silhouette coverage20.56%..35.3685%,largest single-ink share33.6842%,no nearly empty or flat single-ink picture in the audited sequence. Generation mean 0.1156 ms,median 0.1 ms,p95 0.3 ms,max 0.9 ms in this browser,not a phone benchmark. Twelve-entry bounded cache returns the same object on repeat; eviction regenerates deterministically. No generation occurs in step,draw or frame.

Solver evidence:150 explicit hero seeds and150 legacy level-seeded deals pass,plus183 forged level-seeded deals across Levels4..150 and968..1003. All twelve subjects occur in both classes. Grand chips127..130,quick34..38. All732 forged opening columns mix within five chips. Maximum one planning attempt,zero discarded candidates or rescrambles. Planner and independent solveDeal continue to audit exact budgets,front-only commitments,matching exposed bites and five slots; COLUMN LAW,COLOR+EXPOSURE and COLOR-TWIN remain intact.

Actual dispatch clears: Level4 grand Bird128 chip clicks/3750 legal bites and Level5 quick Bird35/950,zero blocked bites,both win dialogs reached with ten lives. All489 nonselected-column comparisons pass. All163 commitments show matching count and pigment glow; all163 final bites immediately start return. A Level39 quick Fish clear also passes36/950; Next picture saves Level40/internal39. Fresh isolated-storage reload restores Level40 with identical signature,exact grid and seeded chip sequence.

Computed fit passes390x844,320x568,375x667,430x932,768x1024,1280x800,844x390 without page scrolling. All controls,holders,board and six sprites fit; all visible count text fits and all four fronts hit-test. All35 dialog cases fit with buttons inside and no internal scrolling. Maximum mapped-window rounding error0.015595 CSS pixels. Chip at390x844 remains51.708229 by39.676270 CSS pixels. Existing landscape height5.149994 remains a touch-comfort caveat.

Controlled fixtures pass sixth-slot rejection,once-only loss spending,retry,restart cancel preserving Level40/four lives,confirmed restart to Level1/ten lives/normal speed,zero-life dispatch lock,no regeneration at299999ms and one life/unlock at300000ms. Six existing photos construct/decode once per fresh instrumented frame; further loads add none.240 step/draw cycles add480 cached-canvas copies and zero new Image,decode,HTMLImageElement draws,createImageBitmap calls or forge generations. Repeated cacheWood leaves paints1. The procedural amber heartwood from948543e5,shell,frame crop[32,125,960,530],window source[100,164,822,466],logical picture[0,0,600,450],geometry and chip art are unchanged. No test setters or external dependencies ship.

Not verified: subjective subject recognition,cozy charm,palette appearance,lit/shaded readability,real iPhone12 Pro Max Safari,safe areas/browser chrome,touch feel or real-device performance. Instrumentation and computed structure are not visual approval. Open a fresh load,not an old tab: https://thefoundationsofgaming.github.io/kindling/ .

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
