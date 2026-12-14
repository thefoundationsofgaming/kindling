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
The owner rejects the whole wall saga and restores the original painted workshop shell. The canonical look is again photo-9485735a.jpg: warm wood, ivy, side pots and books, carved mosaic frame, integrated stone arch and fire, five cream sockets, cubby cabinet and crimson booster panel. There is no separate hearth-band image and no index reference to the three wall-saga images. Saga assets and passes remain in repository history. DESIGN.md remains append-only canon.

Historical base: b98736c95460a2287a4fe4e7b0ff2075a87dd94c, immediately before rejected4313109. Both independent features were already present: pigment-pure Ruling A columns from bc27ce413d5555a8a7cc01c2ddb3a1d02f0f8242 and six-sprite integration from3ca0298fa9398f94d78fab6088d92e1478cd6c47 with positioning566db116ccee4c594e11b794ab872827822387bf. A straight restore preserved them, with no feature transplant.

Implementation commits in order:
- 1e2cd91f6be67cc749fe196d2982081056b31592: exact historical index restore, readback identical, Git blob630a4d32a817013934b4d710c886dbc04aaf11ef.
- b036bd9fa1796c97a5242ff9c5027c3976a112a6: allowed level-pill-only centering and forty-logical-pixel height, clear of hearts.
- 1ef8a56c16d11f5e3461b5a6afe8b0f854da8ff7: owner alignment addendum, translate existing holder boxes to manually checked painted socket anchors during fit. Painting, holder dimensions, five identities and other controls are unchanged. Exact final index blob f479ea866ce6e77593750f7b75b104a7a3411301.

Canon append1983fcf31cf7cf9dde8127ed5e6adc312ba8f00e records this restore and alignment pass with all limitations. This living snapshot is updated in its own commit.

At390 by844 before and after holder correction: arch195.010156 unchanged, header194.993652 unchanged, pill195 unchanged, mosaic194.993652 unchanged, queue195 unchanged. The pill was182.8125 before its separate correction. Actual five-holder envelope194.987305 becomes195.006985. Individual centers108.481445,151.740723,194.993652,238.246582,281.499512 become108.174217,151.592178,195.010155,238.428131,281.846100. Holder top389.809570 becomes391.963776. First holder remains37.578125 by31.585938, other widths37.565430. The nonpainted row container stays194.987305. Shell arch source anchor512 is already centered, so no background shift is appropriate. Manual source socket anchors are[284,848],[398,848],[512,848],[626,848],[740,848]; mapping accounts for the rounded shell-cache height. The shell still fills its game area without new gaps.

Final alignment runtime deployed successfully in Pages run https://github.com/thefoundationsofgaming/kindling/actions/runs/49356549874. Live instrumentation was rerun after that change. All150 seeded deals pass,50 per castle,dragon,boba,with50 distinct supply signatures per picture and reproducible seeds. All600 opening columns are pigment-pure. A full Level4 castle clear uses813 actual dispatches and6144 guarded legal bites,813 arrival checks,zero blocked bites,zero remaining pixels and no life spent. All813 dispatches leave other columns unchanged. Color-twin inks, exposure checks and seven cached mosaic mini-faces remain active.

Computed fit passes390x844,320x568,375x667,430x932,768x1024,1280x800,844x390 with populated queues. Six sprites stay on screen and clear of live chip buttons, settings, speed and boosters. All35 dialog cases and their buttons fit without page or internal scrolling. Fresh restart, cancel preserving Level4, synthetic deadlock spending one life only once, sixth commitment rejection, zero-life lock/rest and five-minute life refill pass. Loss checks are controlled fixtures, not natural-play difficulty claims.

Resource Timing shows each of six photo images once per fresh load. After startup,240 step/draw cycles create zero Image objects,decode calls or bitmaps; shell,28 depth variants and one sprite-sheet paint stay cached. Source inspection confirms cached frame drawing; direct dynamic canvas pixel-read/export interception was unavailable. No dependencies were introduced.

Important remaining limitation: empty holders are transparent and reveal painted sockets, but this exact historical base renders a busy holder as a pigment glow and count, not a cached miniature chip face. The requested committed-chunk-in-socket check therefore does not pass. No later wall-saga renderer was silently imported. Subjective restored appearance and alignment,physical iPhone12ProMax Safari,browser chrome/safe areas and real-device performance still need the owner's phone retest.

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
