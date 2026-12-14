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
The owner rejected an inset gold frame: the wall itself must run edge to edge behind the hearth and five slots. The approved frameless repaint is photo-e3254afc.jpg at the repo root, native 2048x683. The former assets/photo-2f907c46.jpg is preserved but no longer used for this band.

Commits in order: c00845c585040d5bc8fec6e27fed67d5817194f4 adds the repaint. 814bbff7ad64e0427a91a2053f1633a2e9f962ba integrates the full-width wall and remaps the wells. 11bf0d25e554cd50ad3efa38ae72aa00f0d5d887 appends the owner ruling and live evidence to DESIGN.md. 251e67d294a9a2c60cff8b3847a814c2a93bb83c appends a cache-count clarification. 7ac3e316515119d15463f24925aba8a8ca73be84 corrects comments only, with no runtime changes. This snapshot is updated in its own commit.

The wall uses logical x0,width480,height160.078125 and starts four logical pixels below the mosaic. It displays the whole image at native ratio without cropping. The bank reserves 174 logical pixels below the mosaic. The mosaic retains its 31 percent logical-height sizing and clamp. Source-pixel parchment interiors were manually located inside the copper rims: [492,490,154,124], [720,490,154,124], [945,490,154,124], [1170,490,154,124], [1398,490,154,124]. Committed holders retain cached faces selected by actual chip base; empty holders reveal the painting.

Live computed bounds at 390x844: mosaic x46.794921875,y63.171875,width296.3974609375,height261.6376953125,bottom324.8095703125. Wall x0,y328.0595703125,width390,height130.0634765625,bottom458.123046875. Queue container top478.3720703125. Clearances above and below the wall are 3.25 and20.2490234375 CSS pixels. Five holder rectangles and their mapped parchment interiors coincide: y421.3701171875,width29.326171875,height23.61328125,at x93.69140625,137.109375,179.9560546875,222.802734375,266.220703125. These are existing passive commitment displays; chips are the dispatch controls. Subjective finger comfort is not certified by geometry.

Implementation Pages run49343952943 succeeded on December14,2026. Live instrumentation passed seeds1 through50 for each of castle,dragon,boba:150 solver passes,50 distinct orders per picture. A full castle seed12345 clear through actual chip button clicks and deterministic step(80) calls produced6144 legal matching-pigment open-edge bites,813 commitments,813 returns,zero blocked bites,zero rejected taps and no remaining pixels. Each commitment left other column stocks unchanged. All813 actual committed faces matched their base cache. Empty holders had no count or face and transparent backgrounds. Synthetic rendering passed seven cached base faces in all five positions,35 cases.

Computed no-scroll fit passed390x844,320x568,375x667,430x932,768x1024,1280x800,844x390. All visible controls fit. All six full mascot rectangles are on screen and clear of the mosaic,holders,chips and shell controls. All five dialogs and their buttons fit with no internal scrolling at all seven sizes,35 cases. Holder mapping differs by at most0.0000152587890625 CSS pixel across these sizes. No canvas screenshots were used.

A synthetic five-waiting-slot deadlock spent exactly one life once; real retry restored the full castle. Timestamp regeneration restored one life after five minutes. Zero lives locked play and opened rest. Real restart cancel retained level2,speed3,nine lives. Real confirmation reset level0,speed1,ten lives,no swarms and no open dialogs.

One complete2048x683 banner image request was observed. Banner load count1,shell paint count1,and35 depth-cache entries stayed constant through the full castle clear. The35 entries are seven base faces plus28 cached depth variants; live fadeBuilds is28. Source review confirms startup-only decoding and no new per-frame image work. Eating laws,pigment-pure columns,deals,lives,restart,difficulty data and six mascot placements are unchanged. No dependencies were added. Subsequent source edits were comments only; final deployment is checked separately from this snapshot text.

Live game: https://thefoundationsofgaming.github.io/kindling/

Still unverified: subjective frameless composition and socket appearance or comfort on the owner's phone, physical iPhone 12 Pro Max Safari, browser chrome and safe areas, device frame rate. Owner phone retest remains the visual judge.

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
