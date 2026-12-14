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
The owner-approved art-pass workshop is live with the corrected portrait hearth repaint photo-857c60a6.jpg, 1024 by1536 pixels,332750 bytes, uploaded without conversion. The arch grows directly from the plank wall, with a rounded cap, full visible firebox and stone hearth floor. Five cream sockets sit on the lower wooden rail. The original photo-9485735a.jpg and rejected landscape photo-3c63cf33.jpg remain in the root, unreferenced. The shell DOM, pigment-pure columns, six sprites and restored busy-holder pigment glow/count remain intact. No mini-chip face renderer was imported. DESIGN.md is append-only canon.

This pass commits in order:
- 37e6ca2bd15ebef059584c385ba0d77a7d018534: preserve landscape attachment, subsequently rejected.
- 7f1997094dfcab84ee09390066fd9134f14a9f88: preserve corrected portrait asset, blob e4fd2e6fbd37324a070f9c06b9d8c0d70ff9d018.
- a45d4792d48f07812777d7231988b1918b321766: wire both source references and uniform hearth crop, remap source anchors to [284,954],[398,954],[512,954],[626,954],[740,954]. Index blob451e4eb81ca0c2deef978130f9dc1707fce6ff70. Pages run49375548986 succeeded.
- 542a0396a57b146c3d2a97e13ae1cbba51af5ec5: append owner rulings, landscape rejection and live evidence to DESIGN.md without changing earlier canon.
- This separate snapshot commit changes only WHERE WE ARE.

Source anchors are manually measured and rounded to native pixels. The existing resize-only cache and fractional-height compensation remain. New hearth crop [180,655,664,405] maps uniformly to [84.375,hearthTop,311.25,189.84375]. Reserve bankTop=hearthTop+205 and extend the quiet wall only below the rail at source y1064. No cover-fit cropping was introduced.

At390x844, before centers from a temporary reconstruction of the prior mapping were x108.174217,151.592178,195.010155,238.428131,281.846100 at y407.756760. New centers are x108.164063,151.582031,195,238.417969,281.835938 at y438.599548. Mapped painted anchors use the same x values and y438.599840. This is under0.001 CSS pixel mapping error, not subpixel certainty about manual art measurements. Rail holders clear queue buttons by36.979553 CSS pixels; the painted cabinet begins664.274794. Rounded crown top326.271196 clears board bottom324.809570.

Live browser instrumentation, not canvas screenshots: all150 seeded deals pass,50 each castle/dragon/boba,50 distinct signatures each, maximum one attempt, reproducible seed12345. Full Level4 castle clear uses813 actual dispatches,6144 guarded bites,813 commitment and arrival checks,zero blocked bites,won true,zero remaining and10 lives. Busy holder30 matches its remaining30 and radial pigment glow. All four visible column runs are pigment-pure.

Fit passes390x844,320x568,375x667,430x932,768x1024,1280x800,844x390. Every stage box is inside, document dimensions match viewport, all six sprites clear live controls, and all35 dialog cases fit including buttons with no internal scrolling. Controlled fixtures pass restart cancel, fresh restart, loss spending once, sixth rejection, zero-life lock and blocked dispatch, five-minute regeneration. Each of six photo sources appears once in resource timing and decodes once in a fresh instrumented frame. No extra decodes after three level loads and120 step/draw cycles. Another120 cycles preserve shell,depth-fade and ledge cache counters.

Not verified: subjective appearance and exact visual alignment on the owner's phone, real iPhone12ProMax Safari, chrome/safe areas, touch comfort or device performance. The owner is the visual judge. Open a fresh load, not an old tab: https://thefoundationsofgaming.github.io/kindling/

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
