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
The painted shell, seven painted chip faces, and two ember poses are integrated. Deep night blue is the seventh pigment. The new castle uses the approved painting with finer connected pieces in the one to thirty pixel band. Native components below five pixels may stay small; this castle has 560 such components.

Mosaic blocks are cached miniature twins of the matching queue faces. Cleared blocks reveal actual workshop plank grain, cached with a warm glaze. Grid and backing share one rectangle inside the frame. The helper has its own readable band, queue bottoms have shelf padding, and the shell fills the phone height without stretching the painted decorations.

Settings has a confirmed Restart from level one. Cancel keeps the save; confirm removes Kindling progress and returns to the first picture with ten lives. Fresh deals are seeded scrambles accepted only after a winning replay passes.

Live game: https://thefoundationsofgaming.github.io/kindling/

The deployed castle cleared all 6144 blocks with zero wrong-color or buried bites. Dragon and boba also cleared. Fifty seeded scrambles per picture passed the winning-line solver with reproducible results. Restart confirmation, cancel, fresh start, lives, waiting, and forty-two screen-fit checks passed. Restart also persisted correctly after a reload. The owner's physical iPhone Safari retest and on-device performance remain unverified. Do not mistake automated canvas instrumentation for a physical Safari performance test.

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
