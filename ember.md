# Kindling development snapshot

## WHAT THIS IS
Kindling is a painted storybook puzzle about little embers eating a picture, one exposed matching-color block at a time. The workshop is warm wood, glowing glass chips, and a friendly fire.

Designed and Made by Relic & Ember Studios.

## THE LAWS THAT HOLD
The ownership,exposure,queue and guaranteed-opening laws below describe mosaic mode. Match-3 collection rules and their no-absolute-guarantee caveat are recorded in WHERE WE ARE and DESIGN.md.

- Picture pieces are cardinal-connected and contain one pigment. Every picture pixel belongs to exactly one piece, with full coverage. Startup assertions enforce connectivity and ownership.
- Color plus exposure is the whole eating law. A chip is a color and number budget, never wired to a particular picture piece. Any matching pixel may be eaten only when it touches open space on a cardinal edge. Check at commitment, arrival, and before every bite.
- Four independent queue columns advance vertically only in the selected column. Five committed slots include waiting, traveling, eating, and returning embers.
- A buried color commitment waits until matching pixels become exposed. Five waiting commitments with no path cause a loss and spend one of ten lives. A life regenerates every five minutes.
- Every accepted scrambled deal must have a winning line. A seeded solver replays a legal clearing strategy before the deal is allowed into play. Player choices can still lose.
- The whole game and every screen fit at once with no page scrolling, including compact phones. Keep iPhone Safari hardening.
- Zero external dependencies. Keep owned assets in this repo. No user-facing version numbers. No long dash punctuation. Keep JSDoc headers and plain intent comments so Relic can edit by hand.

## WHERE WE ARE
Owner-approved candy restyle, December 14, 2026: match-3 tiles ONLY now take the supplied reference's rounded glossy jelly-candy look. This intentionally departs from fired-glass canon for match-3; mosaic queue faces in Levels1 through10 and21 through50 stay exactly fired glass. No reference ribbon, trophy score, furniture or other UI was imported. Renderer42743b3ad3c202f8e201e78512b64ff73aa01d37 then optical-inset eb0852c0a923f660e7b625fc975e2a6ed27d26cc are live. Append-only ruling and evidence: canon3ae9a240775cbc1adea6d8167434f781b20fc8ba. Pages run49415530638 succeeded, and exact commit readback plus fresh deployed source confirm101560 characters.

The seven80x80 candy caches have pigment-dark rounded rims, saturated translucent domes, gentle sugar swirls, a warm crown, upper-left specular glints and lower reflected light, without a white outline. Cream stays pale versus golden amber; rose stays pink versus red. A cache-only .76 y scale and10px inset make the contour near square at390x844,approximately27.03 by26.75 CSS pixels inside the unchanged31.306641 by40.684245 cell. Other viewport proportions follow the inherited window. Only the match-3 face-cache declaration and its comments changed; all geometry,hit boxes,m3Draw,clear tint,timing,goals,moves,mechanics,queue art,wood,shell photo and forge remain byte-for-byte unchanged.

Final deployed-source regression: all seven requested viewport sizes pass no-scroll,board/goals fit,text fit and60 correct logical plus DOM center hits each. Level11 wins via real swaps/step in21 swaps,six cascades,31 moves left. Seven face objects are built once and retain identity across600 idle step/draw calls per viewport;wood paints1,shell paints1 remain unchanged. Each idle board draw uses60 cached tile draws plus one wood draw. Tests use temporary same-origin frames,isolated storage,suppressed RAF and test-only closure hooks;the harness startup notice was hidden for DOM checks. No hooks or solver shortcut ship,and no canvas screenshots were used.

Independent private preview fetched the identical final public cache code to sample center(40,40) RGB: Amber250/191/13,Red240/44/34,Teal28/218/188,Violet216/66/246,Rose247/126/152,Cream249/224/172,Blue7/127/238. All21 pairings have distinct centers;minimum Euclidean RGB distance100.04,Rose/Cream;Amber/Cream162.39,Red/Rose143.86. This is numeric separability,not subjective readability,color-blind certification or a physical-display measurement. Browser pixel sampling on the authenticated work page was withheld,so this was a separate public-code preview.

Subjective reference resemblance,candy depth,coziness,lit/shaded readability and real iPhone12 Pro Max Safari still need fresh-load eyes,not an old tab. Native touch,safe areas/browser chrome and real-device performance remain unverified. Landscape targets remain small under the inherited fit law. Live: https://thefoundationsofgaming.github.io/kindling/ .

### Preserved matching-kiln implementation evidence
The following gameplay and wider regression evidence predates the candy-only pass. Mechanics are unchanged;only the numerical candy-pass checks above were rerun now.

The owner confirmed ten-level genre blocks and chose collection goals for the new matching kiln. Displayed Levels1 through10 remain mosaic eating;11 through20 are now match-3;21 through50 remain forged mosaics for now. The genre of21 through30 is a future owner decision,not an approved hidden-object block. This supersedes the old proposed10/10/5 arc.

Matching kiln implementation39e864221f7794fd20002f2e2a9d1b8ba4711da7 is live. Append-only canon467534d8f01e37cddb422c040b808db695fbf9f3 records the rulings,definitions,tuning and deployed verification. Pages run49411772826 succeeded;commit-specific source readback exactly matches99468 intended characters. No shell,painting,forge,mosaic planner or queue mechanics were changed.

The matching board is10 columns by6 rows in the same carved frame canvas. Seven core-ink candy faces are now cached once,with domed rounded contours,translucent depth,quiet swirls and warm glints,no white outline. Tap adjacent chips or drag;keyboard arrows plus Space/Enter also work. Straight runs3 or more clear,including4,5,L and T unions,without double-counting intersections. No special match pieces yet. Gravity,top refill,cascades and free warm-notice reshuffles are live. Goal counts and moves appear below the hearth. Each clear and fall phase is180 simulated milliseconds;shared3x accelerates both.

Beginner definitions: Level11 Amber12/Teal12,52 moves;12 Red14/Violet14,57;13 Teal16/Rose16,62;14 Violet18/Cream18,67;15 Rose20/Blue20,72;16 Cream22/Amber22/Teal22,77;17 Blue24/Red24/Violet24,82;18 Amber26/Teal26/Rose26,87;19 Red28/Violet28/Cream28,92;20 Teal30/Rose30/Blue30,97. Seed is displayed N*0x45d9f3b modulo2^32. Retrying or restoring a saved level recreates its goals and opening;unfinished boards are not saved. Refills are seeded but depend on play.

Honesty: unlike mosaic solver-audited opening deals,random-refill match-3 has no absolute win guarantee. A simple immediate-goal greedy solver over50 seeds per level initially won47,47,48,49,40,39,36,27,24,27 games with budgets38,40,42,44,46,48,50,52,54,56. Raising budgets to the final definitions gives50/50 at every level,500/500 total. This is not a human success-rate measurement. No lookahead or solve button ships.

Deployed-source Level11 wins in21 swaps,6 cascades,31 moves left;Level20 wins in54 swaps,14 cascades,43 moves left. Independent collection ledgers match exactly,both win dialogs open with ten lives. Level10 introduces the kiln;Next reaches11. Level20 returns to mosaic21. Scripted exhaustion loses exactly one life;zero-life lock,regen at300000ms but not299999ms,restart cancel/reset and saved13 fresh-context restoration with identical goals and board pass. Edge triples,4/5/L/T/simultaneous runs,invalid swaps,stable gravity,refill and constructed dead-board reshuffle fixtures all pass.

Computed deployed fit passes390x844,320x568,375x667,430x932,768x1024,1280x800,844x390:board/goals in bounds,no text overflow or document scrolling,all60 cell-center hit tests correct. Five dialogs under Levels1,10,11,20 at seven sizes give140 passing cases,including the35 original cases. Synthetic tap-pair and drag paths pass;native capture still needs a real device. At390x844 cells are31.306641 by40.684245 CSS pixels;landscape targets remain small under the inherited fit law. Across600 idle step/draw calls plus four level reloads,wood paints1,shell paints1 and six source-image explicit decode counts1 each remain unchanged. No per-frame board clones or new image loads are introduced;this is not an exhaustive heap or phone benchmark.

Subjective candy appearance,cozy charm,animation feel,physical iPhone12 Pro Max Safari,safe areas/browser chrome,native touch comfort and real-device performance remain unverified. Retest a fresh load,not an old tab: https://thefoundationsofgaming.github.io/kindling/ .

### Preserved picture-forge snapshot
The forge evidence below predates the matching-kiln dispatch and describes the unchanged forge itself,not a claim that Levels11 through20 still play mosaics.

The owner selected A, the picture forge, under the December 14, 2026 ruling: "we need 1000s of different image types so no levels design repeats". The engine and twelve authored pixel subjects are live. This is combinatorial variety from authored art, not thousands of separately authored subjects or procedural noise. Subject library growth is later work.

Implementation commits, in order: d5050deac16137ea4c3b2769137c5bd1076542c0 adds the forge; 6943f50b939b4b07406990cc77f6f5912032db62 gives grand and quick independent ordinals so every subject appears at both sizes. Append-only canon commit88fca7447fb156c46d2cbc805a5f67abb54cb339 records the ruling, studio decisions, mapping and verification. Pages run49405770670 succeeded. Commit-specific source readback and fresh live source match the intended87900 characters exactly by readback and hash.

Subjects: Bird, Fish, Butterfly, Flower, Tree, Mushroom, Lantern, Key, Boat, House, Moon and Gem. Each is a hand-authored16x14 master with three inks and transparent supporting cells. Center sampling emits24x20 subjects on38x25 quick grids and48x40 subjects on75x50 grand grids. Nine placements,mirroring,seven core ink assignments and three broad authored background profiles provide composition variety. Existing cached glossy face indices remain shared with the unchanged queue faces. Each generated quick picture has950 edible cells; each grand has3750.

Displayed Levels1,2,3 keep the original castle,dragon,boba art and pigments:75x50/3750,38x25/573,38x25/431. From Level4,N is grand when(N-1)%3 is zero,otherwise quick. This preserves the existing grand,quick,quick rhythm. The forge pacing still applies when a level dispatches mosaic mode;the matching block overrides displayed11 through20. Tier data and all five tier definitions remain unchanged. Temporary fixtures also solver-pass both classes at beginner,easy,medium,high and extreme.

Class-specific ordinal times7919 modulo3265920 selects subject,position,mirror,palette and background with integer arithmetic. Signature JSON is[sizeClass,subjectIndex,x,y,mirror,paletteArray,backgroundIndex]. Fresh deployed-source audit of Levels4..1003 gives1000 distinct signatures and1000 distinct complete grids,zero collisions,334 grand and666 quick,all twelve subjects in each class. All seven pigments are present. Minimum supply30; tiny-pigment exceptions0/1000 forged pictures. Original approved whole-pigment exceptions remain dragon9,9,9 and boba2,8,9; chip cap30 and minimum10 otherwise hold.

Silhouette coverage20.56%..35.3685%,largest single-ink share33.6842%,no nearly empty or flat single-ink picture in the audited sequence. Generation mean 0.1156 ms,median 0.1 ms,p95 0.3 ms,max 0.9 ms in this browser,not a phone benchmark. Twelve-entry bounded cache returns the same object on repeat; eviction regenerates deterministically. No generation occurs in step,draw or frame.

Solver evidence:150 explicit hero seeds and150 legacy level-seeded deals pass,plus183 forged level-seeded deals across Levels4..150 and968..1003. All twelve subjects occur in both classes. Grand chips127..130,quick34..38. All732 forged opening columns mix within five chips. Maximum one planning attempt,zero discarded candidates or rescrambles. Planner and independent solveDeal continue to audit exact budgets,front-only commitments,matching exposed bites and five slots; COLUMN LAW,COLOR+EXPOSURE and COLOR-TWIN remain intact.

Actual dispatch clears: Level4 grand Bird128 chip clicks/3750 legal bites and Level5 quick Bird35/950,zero blocked bites,both win dialogs reached with ten lives. All489 nonselected-column comparisons pass. All163 commitments show matching count and pigment glow; all163 final bites immediately start return. A Level39 quick Fish clear also passes36/950; Next picture saves Level40/internal39. Fresh isolated-storage reload restores Level40 with identical signature,exact grid and seeded chip sequence.

Computed fit passes390x844,320x568,375x667,430x932,768x1024,1280x800,844x390 without page scrolling. All controls,holders,board and six sprites fit; all visible count text fits and all four fronts hit-test. All35 dialog cases fit with buttons inside and no internal scrolling. Maximum mapped-window rounding error0.015595 CSS pixels. Chip at390x844 remains51.708229 by39.676270 CSS pixels. Existing landscape height5.149994 remains a touch-comfort caveat.

Controlled fixtures pass sixth-slot rejection,once-only loss spending,retry,restart cancel preserving Level40/four lives,confirmed restart to Level1/ten lives/normal speed,zero-life dispatch lock,no regeneration at299999ms and one life/unlock at300000ms. Six existing photos construct/decode once per fresh instrumented frame; further loads add none.240 step/draw cycles add480 cached-canvas copies and zero new Image,decode,HTMLImageElement draws,createImageBitmap calls or forge generations. Repeated cacheWood leaves paints1. The procedural amber heartwood from948543e5,shell,frame crop[32,125,960,530],window source[100,164,822,466],logical picture[0,0,600,450],geometry and chip art are unchanged. No test setters or external dependencies ship.

Not verified: subjective subject recognition,cozy charm,palette appearance,lit/shaded readability,real iPhone12 Pro Max Safari,safe areas/browser chrome,touch feel or real-device performance. Instrumentation and computed structure are not visual approval. Open a fresh load,not an old tab: https://thefoundationsofgaming.github.io/kindling/ .

## WHAT'S NEXT
The next genre block,displayed21 through30,is the owner's future call. Keep21 through50 as forged mosaics until that decision. Await fresh-load matching-kiln feedback before tuning motion,budgets or adding special match pieces. Do not build hidden object or alter the forge or mosaic mode without a new ruling.

Bellows, tongs, hammer, and lantern are coming-soon booster stubs. Monetization seams wait for the owner's go. No purchasing or monetization flow has been added.

## OPEN QUESTIONS
- Zero-life lockout is provisional until the owner rules on it.
- Difficulty tuning remains open.
- Dragon and boba repaints await approval of the castle pattern; their source pictures remain unchanged.

## POINTERS
DESIGN.md is the append-only canon and contains the full rulings. If this snapshot and DESIGN.md disagree, DESIGN.md wins. Update this living snapshot when development moves, without rewriting the historical canon.

index.html contains the inline game, styling, asset caches, startup assertions, seeded deal planner, and solver. The painted images are committed at the repo root. deal-tests.html runs the fifty-seeds-per-picture regression checks in a separate frame and restores the save afterward. The public game is served by GitHub Pages.
