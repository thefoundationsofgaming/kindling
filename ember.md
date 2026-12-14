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
The reference-led unified hearth wall is implemented in 4313109252ea318ebcd0021ac2771eccc117e534. Append-only canon ruling: 5dcfcf8b5512b2c3341b7c4df48cdde9a8932bfd. Pages run 49335483682 succeeded on December 14, 2026. The owner reference was viewed only, never committed.

The entire band under the mosaic is warm horizontal wood, brightest near the owned stone fireplace, with a recessed central panel and upper beam. The approved shell supplies the arch, brick fire opening, logs and flame. New cached procedural paint supplies parchment squares with copper bevels, stems, rail and square posts, shelf pots, colorful rods and corner vines. cacheHearthWall builds once at startup. paintShell copies it on resize, never in the frame loop. No new assets or dependencies. The approved painted chip pieces and six-sprite sheet remain.

At 390x844, computed live CSS pixels: hearth band y324.82 to459.695; arch x127.5625 y325.6325,134.875x90.1875; flame crop region x160.875 y359.7575,68.25x49.5625. These arch/flame bounds are mapped source crop regions, not image segmentation. Five panels are 39x39 at y409.30957 and x84.5,130,175.5,221,266.5. The mosaic is296.3975x261.6377, about31percent of viewport height. All six mascot rectangles are in bounds and disjoint from mosaic, slots, bank and top controls at all seven sizes.

Live deployed instrumentation on same-origin game frames passed all150 solver deals, seeds1 through50 for each of castle, dragon and boba, with50 distinct arrangements each. Actual bank button clicks plus deterministic step calls cleared castle seed12345:6144 legal bites,813 commitments,813 arrivals and813 returns; won with zero pixels left and zero blocked-bite assertions. Controlled fixtures passed five-wait loss, exactly one life charge9/10, retry reset, zero-life lock, five-minute regeneration unlock, restart prompt, cancel preserving level and confirmed reset to level one with ten lives. These are automated fixtures, not natural-loss balance playtests.

Computed fit passed390x844,320x568,375x667,430x932,768x1024,1280x800,844x390. Document dimensions, game, mosaic, slots, bank and controls stayed in bounds; all five dialogs including buttons had no inner or page scrolling,35 dialog cases. Each frame built the new wall once. After100 live step/draw calls the wall build and shell paint counts were unchanged. Source review confirms the new painter is startup-only and no per-frame image processing was introduced. Canvas screenshots were not used.

Pigment-pure column arrangement, committed-slot lifecycle, every eating rule, lives, deals, chunks and difficulty data are unchanged. Picture height remains31percent of logical height clamped240 through340, width76percent. Bank layout reserves more room for the wall. Existing pigment lanes remain subsequences of the solver witness; only the current exact-pigment run is visible, up to five chips. The previous pass's broader purity measurements remain historical evidence in DESIGN.md, not rerun claims here.

Live game:https://thefoundationsofgaming.github.io/kindling/

Still unverified: subjective painted look, reference fidelity, physical iPhone12 Pro Max Safari, browser chrome/safe areas, keyed edges and device frame rate. Owner eyes remain the visual judge.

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
