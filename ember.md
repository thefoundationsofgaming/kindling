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
The owner withdrew procedural wall 4313109 and approved the supplied painted hearth banner. Restore e10de4cf0a48b9b308b9587a4ec88bdd6db602fc first restored index.html byte for byte to b98736c95460a2287a4fe4e7b0ff2075a87dd94c. Both baseline and restored file have Git blob 630a4d32a817013934b4d710c886dbc04aaf11ef, 74398 bytes. No history rewrite.

Approved art is assets/photo-2f907c46.jpg, native 2048x683, committed in 9b70562b47276907407ba9e8d91911a778750d5a. Integration 4a0c7c31b8d1f69020ce5725874751c301c2188b replaces the thin strip with the painted band and aligns five committed holders inside its parchment sockets. Rendering repair 962c6ab336fedd56c592d521a6f1f670c2ec6c83 uses the actual chip base for every cached holder face. Canon ruling and evidence: e509c7921b92a1bb3cb672bc9a3d7ce443d74324. Final implementation Pages run 49339411710 succeeded on December 14, 2026.

Live computed bounds at 390x844: mosaic x46.79492,y63.171875,296.39746x261.63770,bottom324.80957. Painted band x48.75,y328.05957,292.5x97.53809,bottom425.59766. Queue container begins y460.49707. Five holders y393.75781,23.13086x19.99512,at x120.16113,152.15332,183.85352,215.56641,247.26660. Manually mapped parchment interiors differ by less than 0.008 CSS pixel after browser rounding. Mosaic proportions and all six restored mascot placements remain unchanged.

Final deployed code passed 150 seeded solver deals, 50 per picture with 50 distinct arrangements each. Castle seed 12345 cleared with real chip button clicks and deterministic simulation stepping: 6144 legal matching-pigment open-edge bites, 813 commitments and 813 returns,zero blocked bites or rejected taps. Other column stocks did not change on a commitment. Synthetic rendering checks passed for all 890 chip faces across castle,dragon,boba and verified empty parchment holders. A synthetic deadlock spent exactly one life once; retry,five-minute regeneration and zero-life lock passed. Actual settings restart buttons preserved level 2,speed 3,nine lives on cancel,then reset to level 0,speed 1,ten lives with no active swarms or dialogs on confirmation.

Computed fit passed 390x844,320x568,375x667,430x932,768x1024,1280x800,844x390. Document dimensions match each viewport with no scrolling. Visible controls and all six mascot rectangles are in bounds; mascots do not overlap mosaic,holders,chip controls or shell buttons. All five dialogs including buttons fit without inner scrolling at every size, 35 cases. No canvas screenshots were used.

Banner load count 1,shell paint count 1 and fade cache count 28 stayed unchanged through the full castle clear. One complete 2048x683 banner image request was observed. Banner decode is startup-only; resize repositions that cached image and retains existing shell recomposition. No dependencies were added. Eating laws,pigment-pure columns,deals,lives,restart and difficulty data are untouched.

Live game:https://thefoundationsofgaming.github.io/kindling/

Still unverified: subjective painted look and socket appearance on the owner's phone,physical iPhone 12 Pro Max Safari,browser chrome/safe areas and device frame rate. Owner eyes remain the visual judge.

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
