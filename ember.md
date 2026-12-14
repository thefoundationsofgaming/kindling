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
Procedural vertical amber heartwood is live behind eaten cubes under the owner's December14,2026 backdrop ruling. Studio choice, owner may overrule: darker than the wall planks in the same warm amber family, so eaten depth reads as interior and lit cubes lead. Unequal boards, curved fibers, faint knots and soft inner-edge falloff replace the old flat #d2ae7c cache. Base #88512c, shadow/body/amber palette anchors #64391f/#88512c/#965e34, subtle RGB modulation and measured luminance span12.277. Fixed seed732, opaque logical600x450 cache, guarded once-per-load paint and cached copies only. No new photos, Image/decode work, dependencies or shipped test hooks.

Implementation948543e574178ed821bd2ac1375a924b6cc968bd changes only index.html's wood cache and call. Canon18c74b54206073649f3267cc436b2076c6a0f594 appends the ruling, implementation and evidence. The shell photo-732be0a7.jpg, frame crop[32,125,960,530], window source[100,164,822,466], logical picture[0,0,600,450], geometry, pigments, chip dimensions and deals are unchanged. The former tan was cacheWood's opaque base fill, not a separate DOM surface. Cached wood remains under transparent mosaic cells and every gameplay/completion overlay.

Minimum-ten budgets remain live with only exact whole-pigment exceptions: dragon9,9,9 and boba2,8,9; cap30. Castle stays75x50/3750 edible cells, dragon38x25/573 and boba38x25/431. Four mixed independent columns, five committed slots, COLOR+EXPOSURE, COLOR-TWIN, guaranteed seeded deals and all difficulty tiers remain intact. Narrow chips at390x844 remain51.708229 by39.676270 CSS pixels.

Pages implementation run49401816523 succeeded. Fresh deployed source was instrumented in temporary same-origin frames, using computed rectangles and deterministic stepping, not canvas screenshots. All150 explicit seeds and150 normal level-seeded deals solver-pass; all600 normal opening columns mix within five rows. Actual Level4 seed12345 clears through142 chip clicks,3750 legal bites,zero blocked bites and426 nonselected-column checks. Busy holder glow/count, final-bite immediate return and win dialog pass. Fit at390x844,320x568,375x667,430x932,768x1024,1280x800,844x390 has no scrolling. All35 dialog cases fit with buttons and no internal scrolling. Maximum mapped-window rounding error0.015595 CSS pixels. Existing landscape chip height5.149994 is still a touch-comfort caveat.

Restart cancel/reset, sixth-slot rejection, once-only loss spending, retry, zero-life dispatch lock,299999ms no regeneration and300000ms regeneration/unlock fixtures pass. Six photos decode once each per fresh instrumented frame, six Image constructions. Further level loads add none.240 step/draw cycles add no Image/decode, HTMLImageElement draws or createImageBitmap work. Wood paints stays1 after all tests and repeated cacheWood invocation. Opaque edge coverage is established by full-size alpha writes and unchanged geometry, not pixel readback.

Not verified: subjective appearance, edge blending, lit/shaded readability, real iPhone12 Pro Max Safari, safe areas/browser chrome, touch feel or real-device performance. Open a fresh load, not an old tab: https://thefoundationsofgaming.github.io/kindling/ .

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
