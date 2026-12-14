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
Owner ruling A makes the workshop one continuous flat warm wall behind the header,mosaic,approved hearth painting and four chip columns. The original shell background is no longer rendered. No fake plank texture was introduced. The approved root photo-e3254afc.jpg stays full width at native2048x683 aspect, with static CSS feathering at its top and bottom edges. The mosaic's honey maple reveal is intentionally preserved inside the picture only.

This pass commits,in order: e7519467a7d8e1bfc01829cc55577a8317bfaefc unifies the wall and centers the composition; d50dbb55c57454c302e820e57b460c7f9822440d clears the centered level pill above the hearts and sets the sampled fallback; 7b1839d0f78f94cc940469eba8ea73d4fb8213ef corrects a helper comment only; 60b1adc3d75f9d60ec1a3593a7c0a168d79caabd appends ruling A and live evidence to DESIGN.md. This snapshot is updated in its own commit.

The painting is sampled once at startup. RGB means: top edge113.299805,31.739258,2.651855; bottom89.909180,22.221191,1.833984; upper70-row plank field135.882373,51.023382,7.730671; whole painting154.780166,65.448736,15.660848. Rounded average of top,bottom,plank selects#712304,RGB113,35,4. html,body,game share that flat color and background-image none. Gaps above and below the painting show that same ground rather than old shell or queue maple.

Live390x844 centers: header,hearts,level label,mosaic,painted band/source-center arch anchor,five-holder group,queue,hint and tool-row container all195. Actual four-tool envelope194.987305 is rounding only. Four chip columns center71.296875,153.765625,236.234375,318.703125. Before this pass the level pill centered182.8125 and holder group194.619141. Holder centers now108.735352,152.153320,195,237.846680,281.264648,using a two-source-pixel centering offset inside the conservatively mapped wells. The arch remains the unchanged artwork center,not an automatically segmented feature.

Mosaic x46.801270,y63.171875,width296.397461,height261.637695,bottom324.809570. Wall x0,y328.059570,width390,height130.063477,bottom458.123047. Queue x39,y478.372070,width312,height239.6875. Holders keep29.326172 by23.613281 at y421.370117. Chips keep64.59375 by39.8125. Clearances remain3.25 above the wall and20.249023 below. Final label bottom34.9375 clears hearts top35.75. No mosaic,chip or holder shrink.

Pages build84,run49348022052 succeeded for d50dbb55c57454c302e820e57b460c7f9822440d. Final runtime live tests passed all150 solver seeds,50 each castle,dragon,boba,with50 distinct orders per picture and600 pure opening columns. Full castle seed12345 cleared6144 pixels through actual chip clicks and deterministic step(80),813 commitments and returns,zero blocked bites,rejected taps or remaining pixels. All813 committed faces matched the actual chip base cache,and all813 clicks left other column stocks unchanged. Empty slots had no face or number and transparent backgrounds revealing parchment. Synthetic rendering passed35 base-face/slot cases.

Computed no-scroll fit passed390x844,320x568,375x667,430x932,768x1024,1280x800,844x390. All measured controls fit. All six full mascot rectangles were on screen and clear of mosaic,holders,chips,buttons and helper. All five dialogs and their buttons fit without internal scrolling in all35 cases. No canvas screenshots were used. The approved painting itself was inspected directly.

Controlled live fixtures passed exactly-one-life deadlock,repeated-settle no double charge,retry,sixth occupied-slot rejection,zero-life lock,five-minute regeneration,restart prompt,cancel and confirm. A real-grid buried-pigment fixture waited without eating,launched after a cardinal neighbor cleared,and finished its exposed bite and return. These are regression fixtures,not natural-loss balance claims.

One banner image resource request per loaded game frame,including the frame resized through all seven sizes. Wall sample count1,shell bitmap paints0. One hundred draw/bank-rebuild calls preserved cached face URLs,depth builds,wood paints and wall sample counts. All image preparation remains startup-only. No new dependency,asset request,gameplay rule,deal logic,difficulty datum or mascot placement was introduced. Later source edit7b1839d is a comment only. Final documentation deployment is checked separately from the runtime suite.

Live game: https://thefoundationsofgaming.github.io/kindling/

Still unverified: subjective continuous flow,painted-edge blending,socket appearance and finger comfort on the owner's phone,physical iPhone12ProMax Safari,browser chrome/safe areas and device frame rate. Owner phone retest remains the visual judge.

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
