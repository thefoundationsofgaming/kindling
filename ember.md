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
The approved castle remains 96 by 64 with 6144 pixels in 813 connected one-pigment pieces. Dragon and boba, all grids, exposure gates, budget chips, four independent queues, five slots, lives and solver remain unchanged.

The painted shell now copies the complete existing arch, burning flame and ledge below the picture. Picture height is 31 percent of logical height, clamped to 240 through 340, and width is 76 percent to reserve safe side rails. At 390 by 844 the picture canvas is 296.40 by 261.64 CSS pixels and ends at y324.81. Holder tops begin at y389.81. The resulting hearth strip is 65 CSS pixels high. The identified painted flame source rectangle maps to x156.93, y351.48, width 76.17, height 35.04, entirely above holders. Only approved art is used.

The new approved photo-eb4ec2bd.jpg six-pose sheet is sliced on a three by two 512-pixel grid. The actual corner-average key is RGB 252,14,250. A single startup pass keys and feathers compressed matte edges, then caches six transparent images. Two ladder poses flank the frame, three tile-holding sitters occupy its corners, and the wave follows the hearth. Each full 48 by 48 logical sprite rectangle stays on-screen and outside playable rectangles. No new art, dependencies or per-frame image work was added. Physical Safari appearance and independent keyed-edge pixel quality remain unverified.

Live instrumentation on December 14 passed 50 seeds for each picture, 150 total, with 50 distinct deals per picture and reproducible seed 12345. A full castle clear consumed 6144 legal bites with zero blocked, wrong-color or buried bites, 813 commitment checks and 813 arrival checks. Five-wait loss charged one life once, retry reset correctly, sixth commitment was rejected, zero-life lock and timed unlock passed, and restart confirm, cancel and fresh start passed. A hundred draw calls retained face and decoration identities and unchanged wood and shell paint counts.

Pigment investigation, castle seeds 1 through 50: aggregate opening 20 chip counts by base [amber,red,teal,violet,rose,cream,blue] were [21,150,8,369,122,30,300]. Unique-hue opening histogram was 1:6, 2:18, 3:21, 4:4, 5:1. Full-deal chip counts per castle remain [53,173,14,149,180,84,160]. Six openings were single-hue and 24 of 50 had at most two hues. The planner retains seeded token priority and prefers the largest eligible chip of its first reachable color, causing runs. Actual rendered faces match chip base indices. No defect was found that authorizes generation changes; visual clustering is an owner tuning decision. Nothing was rebalanced.

Seven viewport and five-dialog bounds checks cover 390 by 844, 320 by 568, 375 by 667, 430 by 932, 768 by 1024, 1280 by 800 and 844 by 390. Document dimensions equal viewport dimensions. Final live corner-placement verification is recorded in the task result. Canvas screenshots are not evidence. Physical iPhone Safari, safe-area/browser chrome behavior, visual composition approval, keyed fringe appearance and on-device frame rate still need owner retest.

Live game: https://thefoundationsofgaming.github.io/kindling/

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
