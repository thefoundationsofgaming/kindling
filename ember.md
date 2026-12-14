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
Minimum-ten queue budgets are live under the owner's December14,2026 ruling and explicit exception: preserve exact pigments, allowing a smaller chip only when that pigment's whole picture supply is below10. Dragon has three9-cube pigments; boba has9,8,2. Each small pigment uses exactly one chip. All other chips, including final tails and deep stock, have at least10. The unchanged cap is30.

Implementation76fe7e2aa678d50cf2b5cc171a465c3cb23d87b1 changes only the planner and solveDeal audits in index.html. Append-only canon06a685bdcfdfa900702bcc6f11dd70468ddf9cf9 records the ruling, construction repair and live evidence. This separate snapshot commit changes only WHERE WE ARE. Fresh file reads precede every commit and exact SHA readbacks match intended text.

Before, min/max/median and total chips: castle1/30/2,554; dragon9/30/23,27; boba2/30/9,32. After, first normal level per picture: castle10/30/30,146; dragon9/30/30,24; boba2/30/21,21. Typical means median. Across fifty normal level seeds per picture in Levels1..150: castle141..148 chips, dragon24, boba21. Pooled medians30,30,21. Exact edible supplies remain3750,573,431. Castle stays75x50; dragon/boba stay nominal38x25 including transparent wood. No pigment, source image, grid, shell, geometry, chunk partition, CSS or tier data changes. photo-732be0a7.jpg and all owned art remain untouched. All active maps remain beginner; easy/medium/high/extreme data stays present.

The seeded planner now builds budgets from reachable exact-pigment supply rather than connected chunk size. It caps each at30 and reserves a complete final budget of10, avoiding tiny tails. Only whole-pigment supplies under10 use the approved exception. It consumes the runtime first-exposed ordering in its witness, never reserves pixels and never overcommits reachable matching supply. A failed construction is discarded. solveDeal independently checks every chip's integer count, cap, minimum exception, exact supply sums, front-only selection and legal exposed matching bites. Columns remain four mixed, independently advancing witness subsequences; five commitments, COLOR-TWIN, COLOR+EXPOSURE, lives and restart remain unchanged. Seed plus level stays reproducible.

Pages deployment49399584144 succeeded. Fresh deployed code matches the implementation. Temporary same-origin fixtures with isolated saves and deterministic stepping, not canvas screenshots, pass all150 explicit seeds1..50 and all150 normal level-seeded deals, fifty each castle/dragon/boba per set. Repeated explicit seeds reproduce chips and columns. Every tested chip passes the approved minimum exception, including deep stock; exact sums match. All600 opening normal-deal columns mix colors within five visible rows.

Actual Level4 castle seed12345 clears through142 chip button clicks, down from554:3750 guarded legal bites,zero blocked bites,142 commitments,142 arrivals,142 returns,zero rejected taps,remaining0,won true,lives10. All426 nonselected-column equality checks pass. Each final bite immediately enters return with remaining0 while keeping its holder until completion. Busy holder text30 equals remaining30, with matching pigment#f1281e and radial glow.

Computed fit passes390x844,320x568,375x667,430x932,768x1024,1280x800,844x390: no page scrolling; board, buttons, holders and six sprites stay inside. All35 dialog cases fit, including buttons, without internal scrolling. All four opening castle lanes show five rows. Count text rectangles fit their narrow chip in both axes. Chip size at390x844 remains51.708229 by39.676270 CSS pixels. Existing landscape chip height5.149994 remains a touch-comfort caveat, not a new regression.

Controlled isolated-storage fixtures pass sixth-slot rejection, deadlock spending one life exactly once, retry restoring3750 cubes and empty holders, zero-life dispatch lock, no regeneration at299999ms and one life/unlock at300000ms, restart prompt, cancel preserving internal index17/displayed Level18 and four lives, and confirmed reset clearing level save and restoring Level1/ten lives/normal speed. Fixtures are not natural-loss playthroughs.

Fresh-load image instrumentation counts six Image constructions and exactly one decode of each owned photo source. Additional level loads add none. Across240 isolated step/draw cycles:480 cached-canvas copies,zero HTMLImageElement draws,zero new Image/decode work,unchanged shell/wood paint counters. Another240-cycle wrapper records zero createImageBitmap calls. No per-frame image work or dependency was introduced. Instruments are not shipped.

Not verified: subjective appearance, charm, lit/shaded readability, physical iPhone12 Pro Max Safari, browser chrome/safe areas, touch comfort or real-device performance. Retest a fresh load, not an old tab: https://thefoundationsofgaming.github.io/kindling/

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
