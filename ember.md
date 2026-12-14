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
Owner ruling A is implemented in bc27ce413d5555a8a7cc01c2ddb3a1d02f0f8242. DESIGN.md records the ruling and deployed pass in f9fcf5db835c5f4f3f5fee3247e9dcfe5f5d2f74. Numbers still mean exact pixel budgets. Grids, chunks, tier data, color and exposure eating, slots, lives and restart rules are unchanged.

The legal seeded witness is arranged into four independent pigment lanes rather than round-robin stock. Whole painted pigment families are partitioned to maximize distinct opening faces and pure opening depth, then minimize transitions. Each lane remains a subsequence of the legal witness. Only its current exact-pigment run is visible, up to five chips; future runs stay offstage until that run drains. Short runs therefore show fewer than five chips. A column never borrows or moves sideways. The warm top treatment is retained. Twenty-eight dimmed painted variants, four depths for each of seven existing faces, are cached once at startup with progressively darker faces and embossed queued numbers.

Live seeds 1 through 50 per picture: all 150 solver-pass, 50 distinct arrangements per picture, zero rescrambles, reproducible seed 12345. Four distinct opening painted pigments in 150/150 deals; exact-pigment pure visible opening columns 600/600. All 44500 nonempty column states along those clearing lines are pure. Exact pigment transitions total 2254: castle 662, dragon 797, boba 795. Painted-family changes are 662, 233 and 239 respectively. Purity is not bent inside a visible stack: upcoming runs are offstage. Opening visible-depth counts, depth:columns: castle 5:200; dragon 1:69, 2:78, 3:10, 4:23, 5:20; boba 1:73, 2:54, 3:32, 4:6, 5:35. These results do not mean every deal displays twenty chips.

All three deployed pictures fully cleared through actual chip button clicks and accelerated deterministic simulation stepping: castle 6144 legal bites and 813 commitments, dragon 928 and 39, boba 704 and 38. All won with zero pixels left, zero wrong-color or buried bites, and 890 legal commitment and arrival checks. Every click left the other three column stocks unchanged. Controlled live fixtures passed deadlock and one-life charge, retry, sixth-slot rejection, buried waiting and exposure launch, zero-life lock, five-minute regeneration, and restart prompt, cancel and confirmed fresh start. These are automated checks, not a natural human loss or balance playtest.

Computed live fit checks passed 390x844, 320x568, 375x667, 430x932, 768x1024, 1280x800 and 844x390. Document and body match each viewport, playable rectangles stay in bounds, and all five dialogs with their buttons fit with no inner or page scrolling, 35 dialog cases. Canvas screenshots were not used. A hundred draw and bank-rebuild calls retained all cached fade URLs and face identities, fade build count 28, and unchanged wood and shell paint counts. Static cache generation lives only in loadPainted, not the frame loop.

The previous approved hearth, fire, shell and six ledge sprites were not modified. Castle remains 96 by 64, 6144 pixels in 813 connected pieces; dragon and boba art is unchanged. Picture height still follows 31 percent of logical height clamped to 240 through 340, width 76 percent, with safe side rails. The approved photo-eb4ec2bd.jpg sheet remains six startup-keyed 512-pixel slices with corner-average key RGB 252,14,250. No new art or external dependency was added.

Implementation Pages run 49236997848 succeeded. Live game: https://thefoundationsofgaming.github.io/kindling/

Still unverified: physical iPhone 12 Pro Max Safari appearance, browser chrome and safe areas, visual fade/composition approval, keyed-edge appearance and on-device frame rate. Owner device retest is the next visual judge.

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
