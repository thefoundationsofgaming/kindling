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
The approved island castle night painting stays at 96 by 64; dragon and boba stay at 48 by 32 with unchanged subjects. Castle covers 6144 pixels in 813 connected one-pigment pieces, all in the one to thirty pixel band. Dragon covers 928 pixels in 39 pieces, boba 704 in 38. Ownership, coverage and legal edge bites remain asserted.

The owner corrected the fireplace direction: the approved hearth is lowered behind the five holders. The frame expands into its former space. The display canvas is 88 percent wide and 320 logical pixels high instead of 84 percent and 280.8. The mosaic uses 390 canvas rows instead of 350. At 390 by 844, castle cell pitch grows from 3.276 by 2.773 CSS pixels to 3.432 by 3.521; dragon and boba grow from 6.552 by 5.545 to 6.864 by 7.042. Grids are not coarsened.

Cleared blocks reveal uniform honey maple #d2ae7c instead of busy painted grain. Its spatial tone variation is zero by construction. One canvas pixel gutters preserve separation. Seven raised face sprites are cached once, using sampled chip-core pigment inks, warm nonwhite bevels and a soft lower shadow. Existing waving and carrying poses decorate the side ledges outside all playable rectangles. No new painted assets, poses or dependencies were added. Top controls, hearts, tools and studio credit are unchanged.

Live game: https://thefoundationsofgaming.github.io/kindling/

Live instrumentation cleared all three pictures with 7776 legal bites, zero blocked bites and zero startup assertion failures. Fifty distinct seeded deals per picture passed the winning-line solver and reproducibility checks. Five-wait loss, single life deduction, sixth commitment rejection, retry, life regeneration, zero-life lock and unlock, restart confirmation, cancel and fresh start passed. A subsequently loaded frame retained the fresh level and ten lives. Seven viewport sizes passed the board and five dialog fit checks with document dimensions exactly matching each viewport: 390 by 844, 320 by 568, 375 by 667, 430 by 932, 768 by 1024, 1280 by 800 and 844 by 390. Both decorative images decoded and their bounds are outside mosaic, queues and slots. One hundred draw calls left sprite identities and backing and shell paint counts unchanged.

Color twins are checked by source identity and cached ink mapping for all seven face families, not an independent screenshot color sample. Canvas screenshots are not used as evidence. Physical iPhone Safari visual quality, safe-area behavior with browser chrome and on-device frame rate remain unverified and need the owner retest. In particular check the lowered fire behind the holders, the clean expanded frame, and whether the larger cells make the next pigment obvious.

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
