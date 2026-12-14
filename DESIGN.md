# Kindling design canon

This is an append-only record of owner rulings. Add dated decisions below. Do not silently rewrite earlier rulings. The project title is provisional.

## December 13, 2026: founding rulings

- This is a standalone casual mobile puzzle game for Relic & Ember Studios, separate from the gKILN engine for now. That separation may be revisited later, but no integration is authorized tonight.
- The three level types are Ember Feast, match-3, and hidden object.
- Ember Feast has a chunky pixel picture, a dark kiln hole, five white rounded swarm slots, and one numbered ember stack per color. Stack counts equal the matching pixels. A swarm consumes matching pixels one at a time and returns through the kiln. At most five swarms can be active, including those returning. A sixth tap gets a gentle wiggle. Clearing the picture wins and permits advancing. Current level persists on the player's device.
- The first three pictures are a castle under a full moon with aurora, a sleeping dragon, and a boba tea cup.
- Match-3 uses an 8 by 8 grid of glossy kiln-fired beads, adjacent swaps, matches of three or more, ember sparks, gravity, cascades, move limits, and a score target. Build it only after Ember Feast is solid and time remains.
- Hidden object uses an ashen-scene twist: discovering objects rekindles a burned scene from gray back into color. It needs painted scene art. No bad stub is to be built tonight.
- A later creation mode unlocks at a certain level. The threshold is not decided. Players can turn a photo from their device into a playable pixel puzzle. Photos stay on device and never leave it. Shareable puzzles are a later feature, not a license to upload private photos.
- The style bible is mockups/: ember-feast-board.png, match-three-board.png, and hidden-object-ashen-scene.png. These references are canon. The board uses warm wooden planks, amber, deep red, teal, violet, rose, cream, a dark kiln hole, five white rounded slots, and a deep-red footer. The footer has four round white booster buttons with amber rings and tiny green plus badges, depicting bellows, iron tong, hammer, and glowing lantern. Top left is a round amber settings gear, top center a red level pill, top right a gray 3x control.
- Art tonight is drawn in code. Painted assets come later. Boosters show coming soon. Settings include a sound placeholder and the exact About credit: Designed and Made by Relic & Ember Studios.
- Browser based, portrait, touch first, iPhone Safari and desktop mouse support. Zero dependencies and static GitHub Pages only. No version numbers in user-facing text. No em or en dash characters anywhere in authored code, comments, or documents. JSDoc headers and inline intent and invariant comments are required for hand editing. Modular functions are welcome; there is no one-file law.

## December 13, 2026: implementation notes, not new owner rulings

The playable concentrates on Ember Feast. Match-3 and hidden object are deferred. Code-drawn art is deliberately simpler than the canon painted references. Only completed-level advancement is saved, so reloading restarts the current picture. The three maps repeat as level numbers increase. Sound and boosters are placeholders. The reference uploads arrived as JPEG files and are preserved visually as PNG conversions.

## December 13, 2026: fit law and chunk puzzle canon

The entire game must fit the screen at once with zero scrolling on every phone. Scale the whole board to both the available height and width, including smaller footer booster buttons. On desktop keep the portrait board centered with warm space around it. Keep Safari viewport fallbacks. This fit law applies to every future screen and mode.

Pictures must remain recognizable. Break each color into smaller connected chunks and scramble pigment locally through the picture, rather than turning the art into noise. A chunk is exposed when any of its pixels touches cleared space or the picture border. Only exposed chunks may be eaten. Tapping a color captures the exposed chunks of that color at dispatch time. Chunks exposed during that flight wait for a fresh tap, so one dispatch never cascades inward. Color stack counts remain total remaining pixels. Keep five slots, kiln returns, wins, advancement and saved progress.

## December 13, 2026: first 50 levels canon

The owner states: "For the first 50 levels it goes 10 picture removal 10 bejeweled 5 hidden object twice." The 25-level sequence repeats twice: levels 1 to 10 Ember Feast, 11 to 20 match-3, 21 to 25 hidden object, 26 to 35 Ember Feast, 36 to 45 match-3, and 46 to 50 hidden object. Apply this sequence as each mode comes online. Tonight only Ember Feast exists. Do not add placeholders or mode rotation yet; feast picture numbering continues as before.

## December 13, 2026: fine mosaic and compact chip canon

The picture is the visual star. Replace the six large smiling color piles with a tight wrapping grid of small numbered color chips and modest remaining-pixel counts. Use a richer real selectable palette, a dozen or more colors where the art calls for it, rather than four or five colors in large regions. Pictures remain recognizable fine-grained mosaics with small scattered connected chunks. Every additional pigment gets its own chip and count. Keep exposure and dispatch snapshots exactly as ruled above, and keep the entire grid and footer inside the screen with zero scrolling.

## December 13, 2026: difficulty tiers and beautiful palettes

Levels carry these difficulty tiers: beginner, easy, medium, high, and extreme. Keep these tier names exactly. Tuning remains for playtest; do not build a difficulty system in this run. The current Ember Feast levels can be considered beginner-tier material. Levels should be beautiful and offer lots of colors to use; rich palettes are explicitly wanted.

## December 13, 2026: committed bite-size feast implemented

- Each bank chip is one specific picture chunk, not a whole color. Plentiful pigments use roughly 20 to 30 pixels per chip; accents use roughly 5 to 10. Tiny pigments may have a smaller final portion rather than invent pixels. Chunk membership is immutable until retry. Spatial slices may contain separated pixels of the same pigment.
- Below the five slots, the bank reserves exactly five mixed rows. Colors are interleaved, not grouped into color stacks. Each chip shows its own pixel count. Small chips and whole-shell scaling preserve the one-screen fit law.
- Tapping commits one chip to one slot. An exposed chunk launches its own swarm, eats only its own pixels, returns through the kiln and frees the slot. A buried commitment waits in its slot until clearing neighbors exposes it, then launches automatically. It cannot be recalled. Same-color chunks can occupy different slots.
- Five occupied slots with no exposed or traveling swarm is a deadlock and a loss. The warm loss panel spends exactly one life. Retry restores the entire picture and all bank chips. The earlier color-wide dispatch rule is superseded.
- Lives hold at most 10. One life returns every five minutes of real time, including time with the page closed. A full tank banks no credit. Lives and regeneration timestamp persist beside the existing level save using guarded localStorage.
- A warm count and next-life countdown sit near the top bar. Implementation fill-in awaiting Relic's ruling: at zero lives, starting or committing is locked until the next life. The resting screen shows the countdown.
- Difficulty tiers are named exactly beginner, easy, medium, high, and extreme. Every level has a tier and the interface labels it. The three existing pictures are beginner. Tier data controls chunk bands and spatial depth ordering, drifting toward larger and deeper portions at higher tiers. Exact balance remains open to playtesting. No dramatic new mechanics or higher-tier levels are invented tonight.
- Keep the kiln, wins, advancement and saved level, boosters with coming soon toast, settings with studio credit, one-screen fit on every screen, guarded storage, visible startup errors and watchdog. Zero dependencies and static hosting remain laws.
- Match-3, hidden object and the 50-level rotation remain canon only, not implemented here. No user-facing version numbers. JSDoc headers and intent and invariant comments support hand editing.


## December 13, 2026: four wide queue bank canon

The chip bank is four big chips wide, not a strip of tiny chips. Only the front row of four chips is live and tappable. Up to four queued rows sit behind it, so at most five rows and twenty chips are visible. All remaining chunks wait off stage. Committing one front chip removes exactly that chip and slides the queue forward by one position. The next waiting chip becomes live and a chip from off stage joins the back while stock remains. Queued chips are visibly inert. Each chip still owns one specific chunk, and the five slot commitment, exposure, kiln return, deadlock loss and lives rules stay unchanged. The whole bank and every overlay must obey the zero scrolling fit law, scaling chips when needed.

## December 13, 2026: chunky warm chip canon

Chips are big rounded three dimensional blocks with a darker bottom bevel and a subtle shadow, using the kiln fire palette and the warm wooden shell feel. Numbers are large, bold, centered and placed toward the upper part of the face. The live front row is brighter, with a white outline and big white numbers outlined dark. Waiting rows are duller, with no outline and lighter numbers in the chip color that look embossed. The difference between ready and waiting must be unmistakable.


## December 13, 2026: standing exposure law reaffirmed

Only an exposed picture chunk may launch and be eaten. Exposed means at least one of its remaining pixels touches already cleared space or the picture outer border. A buried committed chunk waits in its slot without consuming pixels until another swarm opens a real path. Queue position and planned queue order never count as exposure. Check the actual picture at commitment, while waiting and again before eating begins. Start with an open edge rather than a buried mouthful when the chunk has an open edge.

## December 13, 2026: independent vertical column queues

The bank is four side by side columns, each its own queue and off stage stock. Only each column top chip is live. Taking that chip brings the chip directly below it straight up in the same column. Deeper chips in that column rise and its own off stage stock feeds the bottom of its five visible positions. Other columns stay exactly where they are. Chips never slide sideways, and an empty column never borrows chips from another column. Respect reduced motion and keep every screen within the zero scrolling fit law.

## December 13, 2026: gentle raised blocks and picture chunks

Bank blocks and picture chunks should carry a gentle three dimensional raised quality, never feel flat, and match the reference dimensional feel. Warm chip blocks have soft top highlights, a gentle shaded face, a deeper lower bevel and a subtle shadow. Ready tops remain brighter than waiting chips. The picture mosaic has tasteful light top and left edges and darker bottom and right edges, with true colors and recognizable artwork. Cleared cells remain clearly open, with no leftover bevel. Precompute shading where possible so a phone is not doing heavy decorative work every frame.


## December 13, 2026: one crafted shell button family

The shell buttons share the same gentle raised dimensional quality as the chips, one crafted family. Keep the warm bevels, soft highlights, lower lips and subtle shadows consistent across boosters, green plus badges, top controls and dialog buttons. Preserve their layout and the zero scrolling fit law; boosters remain coming soon stubs.


## December 13, 2026: connected pieces and airtight edge eating

A chunk is one cardinal connected piece of one real pigment. Scattered pixels never share a chunk. Only pieces touching cleared space or the picture border can be eaten. A buried commitment consumes nothing and waits until its real connected blob is exposed. Check the live grid on commit, on arrival and before every bite, with no interior pixel fallback. Assert connectivity, pigment ownership and complete pixel coverage at startup, and fail loudly if they are broken. Build the pigment variation as connected pieces rather than scattered confetti. Large connected regions split to the tier bands; beginner plentiful pieces target 20 to 30 pixels and accents 5 to 10. Native art islands smaller than the accent minimum stay small and separate, never joined across gaps merely to hit a count.

## December 13, 2026: detailed fired glass chips without white outlines

No chip has a white outline or near white edging on its top, left, right or bottom. Mark the live row by richer saturated light, warm lit bold numbers and a restrained warm glow, not a white frame. Keep queued rows dim and embossed with subtle pigment colored rims. Chip faces carry rich fired glass or glazed ceramic detail, refined bevels, deliberate vertical grooves and warm color depth, all within the existing one screen fit law.

## December 14, 2026: approved painted art pass

- The approved painted mockup is the look target: storybook workshop, glossy pigment chips and friendly ember creatures.
- The three owner-approved painted assets live in this repository as photo-9485735a.jpg, photo-50064e6c.png and photo-4c193ca9.png.
- Decode and slice once at startup, cache rounded chip masks for the glow-backed tile sheet, and key ember poses from the actual corner pixels while preserving existing alpha. Draw cached poses on the unchanged swarm paths.
- The portrait painting is contained without distortion. DOM controls align to its top strip, recessed picture, cream slots, four queue bays and red footer. Existing game rules and zero external dependencies are preserved.

## December 14, 2026: phone shell refinements and approved castle painting

- The owner-approved painted castle night scene is committed as photo-5acc99d6.jpg and replaces only the castle source. Its fixed 48 by 32 quantization uses six existing material pigments; frozen rows keep the same pixel ownership across Safari and desktop. Dragon and boba art remain unchanged.
- The new castle covers all 1536 pixels exactly once in 324 cardinal-connected, single-pigment pieces. There are 225 native art components below five pixels, retained as separate small pieces under the existing exception. The remaining pieces use the existing 20 to 30 plentiful and 5 to 10 accent bands. Thin painted roof and aurora regions that cannot take a legal plentiful cut use the existing accent band instead of an illegal undersized cut. No ownership, connectivity, coverage or open-edge bite assertion is relaxed.
- The phone shell fills the viewport by repeating a quiet painted queue-wall strip in a cached shell image. Original painted objects and frame edges retain their full width and proportions. The helper has a dedicated backed band, queue bottoms have shelf clearance, and waiting pigment filters preserve warm cream and recognizable color. Shell composition is cached by layout height and sprites remain cached once per load. Zero external dependencies remain.

## December 14, 2026: expanded painted palette and smaller castle pieces

- Owner ruling supersedes the earlier castle size restriction: painted castle pieces may use the 1 to 30 pixel band wherever the art needs smaller pieces. Cardinal connectivity, one pigment per piece, complete exclusive ownership, full coverage and actual open-edge checks at commitment, arrival and before every bite remain mandatory. Dragon and boba retain their original art and size bands.
- The approved deep night blue tile is committed as photo-d6f763ee.jpg. Its JPEG corner color is detected and keyed once, with a cached painted face for the seventh pigment. Every picture pigment must have a matching cached queue face; startup now asserts this for painted pictures. No additional pigment has been improvised.
- The approved castle painting now uses a finer 96 by 64 quantization with seven material pigments, including deep night blue for sky and water. Frozen rows preserve the same approved quantization across browsers and avoid repeating image processing during play. The final picture covers all 6144 pixels in 813 single-pigment connected pieces, ranging from 1 to 30 pixels. Of these, 560 are native art components below five pixels; they are legal directly under the new band, not artificial disconnected joins. This supersedes the prior 48 by 32, 324 piece castle entry and its temporary accent-band fallback.
- The full-height cached painted shell, separate backed helper, shelf clearance and warmer waiting filters remain in force. Assets are owned files in this repository, with no external dependencies, no per-frame image slicing and no change to swarm timing, column ownership, life regeneration, loss or win rules.

## December 14, 2026: visual twin pigment law

- Owner ruling: the color tapped must be the color eaten, including blue sky pixels and isolated cream stars. Classification anchors must not double as display inks when they make the picture appear nearly black beside its brighter chip.
- Keep the approved seven-pigment castle membership and all ownership and exposure laws unchanged. Sample each actual cached painted chip face core once at load; use that sampled pigment ink for its picture pixels and flying spark effects. Deep night blue therefore reads as the same blue family as its painted chip, and cream and amber remain distinct face-derived inks. No per-frame pixel sampling is allowed.

## December 14, 2026: warm wood reveal behind every picture

- Owner ruling: eaten pixels reveal warm lighter wood, not black, a void or bright white. This is a screen-level treatment shared by castle, dragon and boba.
- Cache a quiet light warm wood fill with subtle grain once, limited to the picture rectangle. Draw it behind the transparent mosaic before remaining tiles. Erasing a consumed tile reveals this wood without altering actual pixel ownership or exposure. Keep face-derived pigment inks, readable beveled tile edges, painted fireplace and all game rules unchanged.

## December 14, 2026: pigment alone chooses what a chip can eat

- Owner clarification supersedes all earlier chip-to-chunk binding language: a chip may consume any exposed picture pixel of its pigment. Color and actual open-edge exposure are the only targeting gates. No chip or swarm reserves, owns or is appointed to a particular picture piece.
- Queue chips are independent pigment and number-budget tokens. Picture chunks retain cardinal connectivity, one pigment and exclusive pixel ownership for art validation only. A chip may cross picture chunk boundaries, and multiple chips of one pigment may consume different exposed parts of the same picture chunk.
- Check live pigment exposure at dispatch, while waiting, on arrival and before every bite. Decrement only the chosen chip budget after a legal matching-pigment bite. Keep five slots including kiln returns, independent column advancement, loss, lives, warm wood reveal and face-derived visual twin colors. Assert per-pigment chip supply equals picture pixel supply at startup.


### Pigment-wide queue planning, December 14, 2026
Queue ordering now simulates exposed color budgets so a complete legal sequence exists under the pigment-wide rule. This generation-only simulation reserves no pixels or pieces. Every runtime chip still eats any exposed pixel of its color, checked at commitment, arrival, and every bite.


### Painted grain and miniature chip twins, December 14, 2026
The reveal now reuses actual workshop plank grain, cached with a warm readable glaze. A shared picture rectangle aligns the consumable grid and backing inside the recessed frame. Every picture pixel renders a cached miniature of its pigment's painted queue face, including the seventh blue face. Sprite preparation and wood painting happen once at load. Pigment-wide exposure rules and all ownership assertions are unchanged.


### Confirmed restart, December 14, 2026
Settings includes Restart from level one with a separate warm confirmation and a keep-progress cancel. Confirm removes only Kindling-owned persisted and fallback state, resets progress to the first picture and ten lives, and clears active play. Cancel preserves the save. Other games on the same host are never cleared.


### Scrambled but winnable deals, December 14, 2026
Fresh deals use a seeded shuffle of pigment-budget priorities. Before play, a solver replays a full clearing line through four column fronts and cardinal open-edge color checks. Failed candidates are discarded and retried with a new seed, never dealt. Supplying a seed reproduces a deal for regression checks. A winning line always exists in every accepted deal; player choices may still cause the canonical five-waiting-slot loss. No chip reserves a picture piece.


## December 14, 2026: readable raised mosaic and lowered hearth

- Owner correction supersedes the earlier fireplace placement: the existing glowing hearth sits behind the five holders, with waiting chips in front of its firelight. The space above belongs to the enlarged picture window.
- Keep all picture subjects and grids intact. Enlarge the displayed window from 84 percent width and 280.8 logical pixels high to 88 percent width and 320 high. The mosaic uses 390 of 450 canvas rows instead of 350, so blocks grow without changing connected ownership or the one to thirty pixel band.
- Replace busy exposed grain with quiet honey maple, #d2ae7c. Clear one pixel gutters separate the cached raised pigment blocks. Pigment derived face cores and warm bevels retain chip color families with no white rims.
- Cache seven shaded block sprites once at startup. Frame and lowered hearth reuse only the approved shell. The waving and carrying poses decorate the outer side ledges without entering picture, queues or holders. No new painted assets or poses are invented.
- Top bar, hearts, tools, studio credit, pigment targeting, lives, restart and seeded winning deal mechanics remain unchanged. Phone Safari physical appearance and performance still require the owner retest.


## December 14, 2026: visible fire and six approved ledge embers

- Owner correction: reserve a full painted hearth strip between picture and five holders. Copy the complete existing arch, burning fire and ledge from the approved shell, not its stone crown alone. The hearth stays below the picture with fire above holder tops.
- Picture height follows 31 percent of logical screen height within 240 to 340 logical pixels. Its width is 76 percent to reserve safe side rails for the approved creatures. This supersedes the earlier 88 percent width. All picture grids and connected ownership remain unchanged.
- The owner approved photo-eb4ec2bd.jpg, a six-pose, three by two sheet. Preserve its two rustic ladders and cream and red carried tiles, violet, teal and blue sitters, and empty-handed wave. Key its actual corner average, RGB 252,14,250, with a compressed-edge feather once at startup. Cache six transparent slices. No invented art or per-frame image processing.
- Replace the two clipped creatures. Keep ladder poses on opposite side rails, sitters at frame corners and the wave beside the hearth. Full sprite rectangles must stay inside the viewport and outside picture, queues, holders and controls.
- Pigment investigation is measurement only. The existing planner favors the first reachable seeded-priority pigment, then the largest eligible chip in that pigment, which can create long runs. Fifty castle seeds produced six single-hue opening windows and 24 opening windows with at most two hues. This is a tuning question, not permission to rebalance. Face selection remains indexed by actual chip base pigment. No generation or game-rule changes in this pass.


## December 14, 2026: owner ruling A, pigment-pure chip columns

Keep every chunk number exactly as it is: the chip number remains its pixel budget. Rebuild deal arrangement so each visible column carries one pigment at a time. Keep four distinct pigments across the four columns wherever the deal allows. The live top is brightest with warm glow, and queued painted faces fade darker and more embossed down the stack. When the current pigment runs out, that column advances to its next pigment.

Color-twin targeting, pigment plus cardinal exposure eating, four independent vertical queues, five committed slots, buried waiting and automatic launch, deadlock loss, lives and regeneration, warm restart confirmation, all picture chunks and difficulty tier data remain unchanged. Do not alter the hearth, fire, sprites or shell. Every accepted deal must retain a solver-verified clearing line; discard and rescramble failures rather than ship an unwinnable deal. Cache dim variants once at startup with no dependencies or per-frame image processing.

### Implementation and deployed pass, not additional owner rulings

Implementation commit bc27ce413d5555a8a7cc01c2ddb3a1d02f0f8242 retains the seeded legal pigment-budget witness, then exhaustively partitions the painted pigment families into four lanes. Each lane is a subsequence of that legal line. The score prioritizes four distinct opening painted faces, then five-deep pure opening faces, then fewer transitions. Actual shade identities and pixel budgets are never merged or renumbered. A lane displays up to five chips from its current exact pigment run only. Later runs remain offstage until that run drains, rather than padding a short run with a different pigment. Therefore shorter runs visibly have fewer than five chips. This supersedes earlier mixed-row presentation, not the vertical queue or eating rules.

Live Pages verification on December 14, 2026 used deployed code instrumentation, actual chip button clicks with deterministic simulation stepping, and computed DOM bounds, not canvas screenshots. Pages deployment run 49236997848 completed successfully for the implementation commit.

Seeds 1 through 50 for each picture: all 150 solver-pass, 50 distinct arrangements per picture, zero rejected candidates and zero rescrambles. Four distinct opening painted pigments: castle 50/50, dragon 50/50, boba 50/50. Exact-pigment pure visible opening columns: 200/200 per picture, 600/600 overall; all four columns pure in 150/150 openings. Every nonempty column state along each clearing line remained exact-pigment pure: castle 40650/40650, dragon 1950/1950, boba 1900/1900, total 44500/44500.

Purity is never bent inside a visible stack. Mid-deal exact-pigment transitions across all four lanes and fifty seeds: castle 662, dragon 797, boba 795, total 2254. Of these, painted-family changes are 662, 233, 239 respectively; other transitions are the existing distinct shades within a painted family. Upcoming runs remain hidden until the current run exhausts. Opening visible-depth histograms, depth:column count: castle 5:200; dragon 1:69, 2:78, 3:10, 4:23, 5:20; boba 1:73, 2:54, 3:32, 4:6, 5:35. The measurement does not imply twenty visible chips in every deal.

Full live clears used seed 12345 and real bank button clicks: castle 6144 legal bites, 813 commitments and returns; dragon 928 legal bites, 39 commitments and returns; boba 704 legal bites, 38 commitments and returns. All three won with zero pixels left and zero wrong-color or buried bite violations. All 890 commitments and arrivals passed exposure instrumentation. Each click left the other three column stocks unchanged.

Controlled live state fixtures passed five-wait deadlock, exactly one life charge, retry reset, rejection of a sixth occupied-slot commitment, buried waiting then exposure launch, zero-life lock, five-minute regeneration unlock, and restart prompt, cancel and confirmed fresh start. These fixture checks are not a claim of human playthrough or natural-loss difficulty balance.

Computed fit passed 390x844, 320x568, 375x667, 430x932, 768x1024, 1280x800 and 844x390. Document and body match each viewport with no scrolling. Game, picture, slots, bank, live controls and footer are in bounds. Settings, restart, win, loss and rest dialogs, including buttons, are in bounds with no inner or page scrolling at all seven sizes, 35 dialog cases.

All 28 queued variants, four per each of seven original painted faces, are generated during loadPainted only. Top faces keep their existing warm treatment. One hundred live draw and bank-rebuild calls left the 28-build count, cached URLs, original face identities, wood paint count and shell paint count unchanged. No new per-frame image processing or external dependency was introduced.

Not verified: physical iPhone 12 Pro Max Safari appearance, safe-area/browser chrome behavior, subjective fade and composition approval, or on-device frame rate. Live browser instrumentation cannot certify these. Owner retest remains the visual judge.


## December 14, 2026: one warm hearth wall

Owner reference supersedes the thin fire strip and plain slot row. The whole band below the mosaic is one orange-brown horizontal plank wall with recessed central panel and top beam. The existing approved shell supplies the stone arch, brick opening, logs and flame. Five parchment panels have glossy copper bevels, stems and a wooden rail with side posts. Shelves, pots, colorful rods and corner vines are cached procedural paint. The supplied reference is visual guidance only and is not committed. All approved six-sprite mascots remain in safe side rails. Mosaic proportions and every pigment-pure column, deal, bite, slot, life, restart and difficulty law remain unchanged. New wall paint is built once at startup; resize composition copies that cache. Visual acceptance requires owner eyes on the deployed page.


## December 14, 2026: approved painted hearth banner and baseline restoration

The owner withdrew the procedural hearth wall in 4313109 and approved the supplied painted banner and restore step. This ruling supersedes the preceding procedural wall ruling. First restore index.html exactly from b98736c95460a2287a4fe4e7b0ff2075a87dd94c, then add the approved painting, never rewrite history. Restore commit e10de4cf0a48b9b308b9587a4ec88bdd6db602fc was read back byte for byte against that baseline: both are 74398 bytes with Git blob 630a4d32a817013934b4d710c886dbc04aaf11ef.

The approved image is assets/photo-2f907c46.jpg, native 2048 by 683, committed in 9b70562b47276907407ba9e8d91911a778750d5a. It supplies the warm plank wall, recessed lighter panel and beam, stone arch and fire, five parchment sockets with copper rims, rail, shelves, pots, rods, vines, painted mascot and gold trim. It is the new visual for the band between mosaic and chip columns, not a procedural recreation. The band is a little smaller than the restored presentation, with breathing room on both sides. The mosaic remains the hero at the unchanged 31 percent logical screen height, clamped to 240 through 340 logical pixels.

Implementation 4a0c7c31b8d1f69020ce5725874751c301c2188b places the native-ratio banner at logical x60, width360, height120.05859375, four logical pixels below the mosaic. The column reserve is 130 logical pixels below the mosaic rather than 137. The five holders align to manually mapped parchment interior rectangles in source pixels: [500,460,162,140], [724,460,162,140], [946,460,162,140], [1168,460,162,140], [1390,460,162,140]. These are source-art mappings, not automated image segmentation. Empty holders reveal painted parchment. Committed pigment budgets retain their remaining count and cached painted chip face until return. Rendering repair 962c6ab336fedd56c592d521a6f1f670c2ec6c83 resolves shade identities through the actual chip base pigment. Eating, columns, deals, lives, restart and difficulty data are unchanged. The six approved mascot sprites keep their restored placements and startup caches.

Live Pages verification on December 14, 2026 used deployed JavaScript instrumentation, real chip button clicks with deterministic step(80) calls, and computed DOM bounds. No canvas screenshots were used. The restore, art, integration and rendering repair were new web-editor/upload commits on main, with no force push.

At 390 by 844 CSS pixels, the mosaic is x46.79492, y63.171875, width296.39746, height261.63770, bottom324.80957. The painted band is x48.75, y328.05957, width292.5, height97.53809, bottom425.59766. The queue container begins y460.49707, leaving room below the art. All five holder rectangles are y393.75781, width23.13086, height19.99512; their x positions are 120.16113, 152.15332, 183.85352, 215.56641 and 247.26660. The mapped parchment interiors are y393.75140, width23.13721, height19.99317, at x120.16113,152.15332,183.85986,215.56641,247.27295. Browser rounding differs by less than 0.008 CSS pixel across the seven tested sizes.

Fit passed at 390x844, 320x568, 375x667, 430x932, 768x1024, 1280x800 and 844x390. Document dimensions equal each viewport with no page scrolling. Visible chip, header and footer controls fit. All six mascot rectangles are inside the viewport and disjoint from the mosaic, holders, chip controls and shell buttons. All five dialogs, including buttons, fit without internal scrolling at all seven sizes, 35 cases.

Seeds 1 through 50 for each of castle, dragon and boba passed the deployed solver, all 150, with 50 distinct arrangements per picture. Full castle seed12345 cleared through actual chip buttons with 6144 legal matching-pigment open-edge bites, 813 commitments and 813 returns, zero blocked bites, zero rejected taps and no changes to the other three column stocks on a commitment. The run used one active commitment at a time. A synthetic rendering audit checked all 890 chip faces across the three pictures in the five holder positions, using each actual chip base, and verified empty holders remove the face and count. A synthetic five-waiting-slot deadlock spent exactly one life, including on repeated settle; retry recovered. Timestamp-based five-minute regeneration restored a life, zero lives locked play and opened rest, and restart reset level zero, ten lives, no active swarms, normal speed and closed dialogs. The real settings and confirmation buttons were exercised: cancel retained level2, speed3 and nine lives; confirm reset them to level0, speed1 and ten lives.

Banner decode occurs once at startup. One banner image request and a complete 2048 by 683 image were observed. Banner load count1, shell paint count1 and cached fade count28 were unchanged through the full castle clear. Source review confirms no per-frame banner decoding or pixel processing. Resize retains the existing shell recomposition behavior and only repositions the already decoded banner.

Not verified: subjective painted composition and socket appearance on the owner's phone, physical iPhone 12 Pro Max Safari, browser chrome and safe-area behavior, or device frame rate. Viewport iframe geometry and deterministic simulation do not certify those. Owner retest is the visual judge.


## December 14, 2026: frameless wall runs edge to edge

Owner ruling supersedes the framed banner presentation: no inset frame. The wall itself runs edge to edge behind the hearth and five slots, with no shell wood seams beside the painting. Use the newly approved repaint, plain warm planks to all four edges, not a procedural substitute. Preserve the full stone arch, visible fire, five cream parchment sockets on their rail, shelves, pots, rods, ivy and painted mascot. The mosaic stays the hero and the band keeps breathing room above and below.

Approved repaint photo-e3254afc.jpg is a new root asset, 2048x683, committed in c00845c585040d5bc8fec6e27fed67d5817194f4. Old assets/photo-2f907c46.jpg remains untouched in the repository and history but is no longer the band source. Implementation 814bbff7ad64e0427a91a2053f1633a2e9f962ba displays all of the new image at logical x0,width480,height160.078125, four logical pixels below the mosaic. No crop or distortion. The bank reserve is now 174 logical pixels below the mosaic. Native ratio and clearances fit at the requested sizes without reducing the wall width. The mosaic keeps its existing 31 percent logical-height sizing and clamp.

Manually located source-pixel parchment interior rectangles, inset from copper and rounded corners, are [492,490,154,124], [720,490,154,124], [945,490,154,124], [1170,490,154,124], [1398,490,154,124]. These replace the old image mapping. They are manual visual measurements, not automated segmentation. The five holder rectangles follow that mapping and retain actual-base cached committed faces and transparent empty backgrounds. No game rule, deal generator, difficulty datum, sprite placement or cache behavior changed.

Live Pages run 49343952943 succeeded for implementation 814bbff on December 14, 2026. Deployed JavaScript and computed DOM instrumentation, not canvas screenshots, measured the following at 390x844 CSS pixels. Mosaic x46.794921875,y63.171875,width296.3974609375,height261.6376953125,bottom324.8095703125. Wall x0,y328.0595703125,width390,height130.0634765625,bottom458.123046875. Queue container y478.3720703125. Clearances are 3.25 above and 20.2490234375 below the full wall. The wall equals the shell width and retains the native 2048:683 ratio.

Each holder and its mapped parchment interior has y421.3701171875,width29.326171875,height23.61328125. Their respective x coordinates are 93.69140625,137.109375,179.9560546875,222.802734375,266.220703125. Computed holder and mapping bounds coincide at 390x844. Maximum rounding difference across all seven tested sizes is 0.0000152587890625 CSS pixel. This confirms geometric registration to the manually chosen wells, not subjective finger comfort or painted appearance. Holder elements remain passive commitment displays under existing gameplay; chips are the interactive dispatch controls.

Computed fit passed at 390x844,320x568,375x667,430x932,768x1024,1280x800,844x390. Document dimensions equal each viewport. Visible header, footer and chip controls fit. All six full mascot rectangles are on screen and disjoint from the mosaic,holders,chip controls and shell buttons. Every dialog and its buttons fits with no internal scrolling at each size, all 35 cases. The mosaic bottom stays above the wall top and the queue container starts below the wall bottom at every size.

The deployed solver passed seeds1 through50 for castle,dragon,boba,150 of150,with50 distinct arrangements per picture. A complete castle seed12345 clear used actual chip button clicks and deterministic step(80) calls:6144 legal matching-pigment open-edge bites,813 commitments,813 returns,zero blocked bites,zero rejected taps and zero remaining pixels. The other three column stocks did not change on each commitment. All813 actual committed faces matched their actual chip base cache. Empty holders had no count or background image and transparent background color. A separate synthetic rendering audit passed all seven cached base faces in all five slots,35 cases.

Synthetic five-waiting-slot deadlock testing temporarily forced no exposed pigment in the test browser only. It spent exactly one life,including repeated settle,then the real retry button restored the castle. Timestamp regeneration restored one life after five minutes. Zero lives locked play and opened rest. Real settings,restart and cancel buttons preserved level2,speed3,nine lives on cancel. Real confirmation reset level0,speed1,ten lives,no active swarms and no open dialogs.

Exactly one new banner request and one complete2048x683 decode were observed. Banner load count1,shell paint count1,and35 existing depth-tile cache entries remained unchanged through the full castle clear. The35 count includes the existing empty cache entry; no cache generation code was changed. Source diff preserves startup-only decoding and all existing per-frame rendering; no per-frame image decoding,slicing or pixel processing was introduced. All tests were browser-only instrumentation and did not add a solve shortcut to the shipped game. The first combined synchronous test exceeded the tool time limit and reloaded; only the subsequent completed asynchronous run is reported as the gameplay result.

Not verified:subjective frameless composition,socket comfort or appearance on the owner's phone,physical iPhone12ProMax Safari,browser chrome and safe areas,or device frame rate. Owner phone retest remains the visual judge. No screenshot of a black canvas was used as evidence.


### Cache count clarification for the frameless wall pass

The 35 depth-tile cache entries above are seven original base faces plus 28 cached depth variants, not an empty cache entry. The live fadeBuilds counter is 28. The earlier empty-entry explanation was incorrect; the measured before and after total of 35 remains correct. No cache construction or gameplay code changed.


## December 14, 2026: owner ruling A, one continuous centered wall

Owner approved keeping the working pieces and making the entire screen one continuous warm wooden wall, as in the studio mockup. The approved photo-e3254afc.jpg painting stays full width and uncropped. The header, mosaic surround and chip-column backing share a flat warm wood family. No procedural fake planks, leftover honey maple queue panels, old shell strips or hard band edges. The mosaic remains the hero at its unchanged dimensions. Chips and holders keep their sizes. Center the header group, mosaic, five-holder group, queue, helper and tools on the viewport axis, with symmetrical columns. Keep the already centered painted arch. Eating, pigment-pure columns, deal generation, lives, restart, difficulty, cached mascots and dialogs remain unchanged. DESIGN.md remains append-only canon.

Implementation commits, in order: e7519467a7d8e1bfc01829cc55577a8317bfaefc unifies the flat wall and centers the composition; d50dbb55c57454c302e820e57b460c7f9822440d constrains the decorative level pill to forty logical pixels to clear the hearts and sets the measured startup fallback; 7b1839d0f78f94cc940469eba8ea73d4fb8213ef corrects the retired shell-strip JSDoc only. The living snapshot follows in its own commit. No history was rewritten.

### Measured before and after, 390 by 844 CSS pixels

Before: header container center194.993652, hearts195, level label182.8125, settings28.513672 and speed349.286133. Mosaic center194.993652. Painted band center195, including its source-center arch/fire anchor at source x1024. Five-holder container195 but actual outer holder group194.619141. Queue195. Four chip column centers71.296875,153.765625,236.234375,318.703125. Hint194.987305. Tool row container194.993652. The primary alignment error was the level label, 12.1875 CSS pixels left of the axis, not a displaced queue.

After: header container, hearts, level label, mosaic, painted band/source-center arch anchor, holder container and actual holder group, queue, hint and tool row container all center195. Settings28.520020 and speed349.292480 flank the centered level pill. Four column centers remain71.296875,153.765625,236.234375,318.703125, symmetric around195. The actual four-button tool envelope is194.987305, a0.012695 CSS pixel rounding difference. Five holder centers are108.735352,152.153320,195,237.846680,281.264648. Centering the holder group adds only two source-image pixels to the conservative well offsets, without changing size. The painted feature anchor is the unchanged center of the approved artwork, not a claim of automated arch segmentation.

The mosaic remains width296.397461,height261.637695 at x46.801270,y63.171875,bottom324.809570. Its before x was46.794922; size and vertical placement are unchanged. Band x0,y328.059570,width390,height130.063477,bottom458.123047. Queue x39,y478.372070,width312,height239.6875. Chip controls remain64.59375 by39.8125. Holders remain29.326172 by23.613281 at y421.370117. Final level pill y2.4375,height32.5,bottom34.9375 clears hearts top35.75. No chip, holder or mosaic shrink was used.

### Flat wall sampling and edge treatment

The existing banner decodes once. Startup samples the complete top and bottom pixel rows, the upper seventy source rows as a broad plank field, and the whole painting. RGB averages: top113.299805,31.739258,2.651855; bottom89.909180,22.221191,1.833984; plank field135.882373,51.023382,7.730671; whole painting154.780166,65.448736,15.660848. The rounded channel average of top,bottom,plank field selects RGB113,35,4,hex#712304. This is a sampling-based warm dark wood ground, not an imitation of painted grain.

html,body and game compute to rgb(113,35,4),background-image none. The old shell bitmap is not recomposed or used as the background. The top and bottom outer eight percent of the existing banner are statically feathered with CSS masks into that flat ground. This preserves native aspect and geometry while removing the abrupt outer rectangle; subjective blending still requires owner eyes. The3.25 CSS pixel gap above and20.249023 below the painting now show the same flat wall. Live hit tests at x1,195,389 and y326,468 found only game/body/html with the shared color and no background image. Thus the old shell or honey maple queue backing does not remain in either gap. The canonical honey maple inside the mosaic reveal is deliberately unchanged, not a leftover queue panel.

### Live verification, December 14, 2026

Pages build84,run49348022052 succeeded for d50dbb55c57454c302e820e57b460c7f9822440d. Tests read deployed code in same-origin frames and use computed DOM bounds, numeric startup instrumentation, actual chip button clicks and deterministic step(80) calls, not canvas screenshots. The subsequent7b1839d commit changes a comment only. No solve shortcut or state setter was added to the shipped game. Test fixtures are temporary browser instrumentation, not player-facing controls.

All150 seeded deals passed the real solver: seeds1 through50 for castle,dragon,boba,50 distinct arrangements per picture. Each picture had200 pure opening columns,600 of600 overall. A complete castle seed12345 clear won with zero remaining pixels,6144 legal matching-pigment exposed-edge bites,zero blocked bites,813 commitments,813 arrivals,813 returns and zero rejected taps. Every one of813 clicks left the other three column stocks unchanged. Every actual committed face used its chip base cache. Every completed return left empty holders with no number,no face and transparent background revealing the painted parchment. The source painting was also inspected directly, without using a black canvas capture. Synthetic holder rendering passed all35 base-face/slot pairs.

Controlled state fixtures passed five-wait deadlock, exactly one life charge and no second charge on repeated settle, full retry reset, sixth-slot rejection, zero-life lock, five-minute regeneration unlock, restart prompt, keep-progress cancel and confirmed fresh start. A separate real-grid fixture isolated a buried pigment pixel: it remained uneaten while waiting, automatically launched only after clearing its cardinal neighbor, then completed the legal exposed bite and kiln return. These are regression fixtures, not claims about natural loss difficulty.

Computed fit passed390x844,320x568,375x667,430x932,768x1024,1280x800,844x390. Document and body dimensions equal each viewport. All measured game regions and visible controls fit. All six full mascot rectangles stay on screen and disjoint from the mosaic,holders,chip controls,header/footer buttons and helper. Settings,restart-confirm,win,loss,rest dialogs and their buttons fit without internal scrolling at every size,35 cases. Level label stays above hearts at every size. Mosaic-to-band and band-to-queue clearances stay positive throughout.

One banner resource request was recorded per loaded game frame, including the frame resized through all seven sizes. The startup wall sample count stays1. One hundred draw/bank-rebuild calls left cached URLs,depth-variant builds,wood paints,wall samples and shell paints unchanged. Shell bitmap paints are now0. There are no new asset requests,dependencies,per-frame image samples or procedural plank textures. Gameplay functions and difficulty data were not edited.

Not verified: subjective continuous flow, actual painted-edge appearance and finger comfort on the owner's phone,physical iPhone12ProMax Safari,browser chrome/safe areas or on-device frame rate. The owner retest remains the visual judge. Instrumentation establishes layout,background ownership,resource counts and game regressions,not subjective visual approval.

## December 14, 2026: full-screen painted wall, owner Go

The owner rejected the sampled flat #712304 shell as an empty void rather than wood. His Go approves one continuous painted plank wall behind the whole screen, replacing both the flat presentation and the separate band. The attached portrait is authoritative. No procedural grain, extra framing, recoloring or painted-edge masks. The flat tone is loading fallback only. Existing art stays in the repository and history.

Implementation uses photo-e75e630b.jpg, actual decoded dimensions 863 by 1823. It is one fixed viewport image with centered CSS cover, decoded once at startup. There is no band element or reference to photo-e3254afc.jpg in index.html. No queue wash was added. Manual conservative parchment interiors in source pixels are [151,983,85,81], [270,983,85,81], [389,983,85,81], [508,983,85,81], [627,983,85,81]. The original logical holder size 36.09375 by 29.0625 is retained and centered within those interiors after the cover transform. Empty holders are transparent. Busy holders keep their base-specific cached faces and existing count. These are commitment displays, not newly interactive buttons.

The mosaic size and position, pigment laws, difficulty, solver, deals, lives, restart and six sprite definitions are unchanged. Resize geometry must track the viewport image rather than a retired band. Cover on nonportrait viewports can crop substantial top and bottom art; numeric visibility and control overlap require explicit live reporting, not assumptions based on the portrait. Instrumentation and final regression results are recorded in the living snapshot after deployment. Subjective appearance and actual iPhone Safari remain for owner retesting.


## December 14, 2026: owner rejects the wall saga and restores the art-pass shell

The owner says "Let's go back to this one" and rejects the entire wall saga. The earlier art-pass shell is again the canonical look: the owned warm amber workshop painting, ivy and side props, carved mosaic frame, integrated stone arch and fire, five cream beveled sockets, wooden cubby queue with dividers and shelf, and crimson booster panel. The procedural wall beginning at 4313109252ea318ebcd0021ac2771eccc117e534 and all later banner, frameless banner, flat fill and full-screen wall passes remain in history. They are not the current look. This ruling supersedes their visual directives, not the independent pigment or sprite rulings.

Restoration base is b98736c95460a2287a4fe4e7b0ff2075a87dd94c, the immediate parent of 4313109. Its index.html already includes Ruling A pigment-pure columns from bc27ce413d5555a8a7cc01c2ddb3a1d02f0f8242 and the six-pose sheet from 26e4a1da96a57356eaedd463aabd5b675b5397de, integrated by 3ca0298fa9398f94d78fab6088d92e1478cd6c47 and positioned by 566db116ccee4c594e11b794ab872827822387bf. No reapplication or mixed historical shell was needed.

Restore commit 1e2cd91f6be67cc749fe196d2982081056b31592 replaced index.html through the GitHub web editor. Readback matched the historical text exactly and both have Git blob 630a4d32a817013934b4d710c886dbc04aaf11ef. Pages run https://github.com/thefoundationsofgaming/kindling/actions/runs/49354164510 succeeded. No saga assets were deleted.

The one allowed separate correction is b036bd9fa1796c97a5242ff9c5027c3976a112a6. At 390 by 844 the historical pill center was 182.8125, 12.1875 CSS pixels left of scene axis 195. Translate only the pill by 15 logical pixels and constrain its height to 40 logical pixels. Its deployed center is now 195, top 1.21875 and bottom 33.71875; hearts start at 35.75. No other shell rule or gameplay code changed. Exact corrected readback has blob 3e99cf49c372e53ed19b890c78174012ddbf0acb. Pages run https://github.com/thefoundationsofgaming/kindling/actions/runs/49354665682 succeeded.

Live instrumentation on December 14, 2026, not canvas screenshots: the corrected source is serving at https://thefoundationsofgaming.github.io/kindling/. No hearth-banner element or reference to photo-2f907c46.jpg, photo-e3254afc.jpg or photo-e75e630b.jpg remains in index.html. The shell source is photo-9485735a.jpg, 1024 by 1536, decoded once and recomposed into the historical shell cache at layout changes. The original source was also inspected directly. The arch and flame are copied into this shell cache rather than a separate band element. The cubby cabinet, crimson panel, painted frame and five socket art are retained by exact restoration. Five transparent empty holders use the historical socket positions. At 390 by 844 their top is 389.809570, height 31.585938 and outer horizontal extent 89.692383 through 300.282227. The six keyed frame-ember images use the approved six slices, remain visible and have no overlap with live chip buttons, settings, speed or boosters at any tested viewport. Golden castle remains the painted seven-pigment source. Level 4 beginner was exercised without changing the default fresh-player progression.

The 150 seeded deals pass, 50 each castle, dragon and boba. Each picture has 50 distinct supply signatures, reproducible seed 12345 and maximum one planner attempt in this run. A full Level 4 castle clear dispatched 813 chips through actual dispatch and step functions, consumed all 6144 pixels with 6144 guarded bites, 813 commitment checks and 813 arrival checks, zero blocked bites, no life loss, and reached won with zero pixels remaining. No pixel was manually cleared. Four visible column runs remain pigment-pure, with cached depth fade. Seven miniature pigment faces are cached for mosaic rendering and color twins use the same sampled inks. The source retains live pigment plus actual exposure checks before every bite.

Fit checks used same-origin frames and computed rectangles at 390 by 844, 320 by 568, 375 by 667, 430 by 932, 768 by 1024, 1280 by 800 and 844 by 390. At all seven sizes document scroll dimensions equal the viewport, the board, slots, queue, helper and control boxes are inside it, all six sprites are inside it and no sprite intersects a live chip or button. All five dialogs, loss, rest, preferences, restart confirmation and win, fit with content inside their client area. These are browser layout checks, not physical Safari or finger comfort claims.

Regression checks: fresh restart gives level one, ten lives and normal speed; cancel returns to preferences without losing progress. A synthetic five-waiter deadlock fixture exercises settle: six lives become five exactly once even after a second settle. Zero lives opens rest and locks the board; one elapsed five-minute interval restores one life. The fixture does not claim a naturally played loss sequence.

Performance evidence: each of the six owned photo assets appears once in the fresh-load Resource Timing image entries. After startup, 240 step and draw cycles created zero new Image objects, zero decode calls and zero createImageBitmap calls. Shell cache count, 28 depth variants and one sprite-sheet paint did not change during those cycles. Source inspection confirms drawing copies cached faces, poses, wood and mosaic. Direct interception of canvas pixel-read and export methods was unavailable in this browser, so that part was not dynamically measured. No external dependency was added.

Important restored-state limitation: empty slots reveal the painted socket interior, but busy slots in this exact historical base show a radial pigment glow and remaining count, not a cached mini-chip face. A live out-phase slot with count 30 confirmed this. Therefore the requested committed-chunk-in-socket rendering check does not pass. Do not silently import a later wall-saga holder renderer or claim it passed. This pass preserves the exact approved restoration scope plus only the allowed pill correction. Subjective art blending, visual match to the owner's reference, physical iPhone 12 Pro Max Safari, browser chrome and safe areas, and real-device performance still need the owner's eyes on the phone.


### Owner alignment addendum and deployed correction

During this pass the owner reports that the hearth and slots are not aligned. At 390 by 844, before the socket correction, the artwork's own source-center anchor x512 maps through the unchanged crop to arch x195.010156. Header container194.993652, centered pill195.000000, mosaic194.993652, queue195.000000 and actual outer-holder envelope194.987305. Individual holder centers are108.481445,151.740723,194.993652,238.246582,281.499512. These horizontal differences are subpixel rounding, not a crooked arch that justifies moving the painting.

Commit1ef8a56c16d11f5e3461b5a6afe8b0f854da8ff7 changes only holder alignment during fit. The approved original source was inspected at native scale with coordinate guides, not a canvas screenshot. Manually checked socket center anchors are source[284,848],[398,848],[512,848],[626,848],[740,848], a symmetric conservative alignment of the five painted wells. These are manual artwork measurements, not automated segmentation. Translate the existing boxes to these anchors through the existing hearth crop and compensate the shell cache's rounded height. Retain every holder's width, height, semantics, commitment identity and transparent empty background. The shell image, all paint operations and background position remain unchanged, so no wall gap is introduced. The existing pill correction stays.

After at390 by844: arch195.010156, header194.993652, pill195.000000, mosaic194.993652, queue195.000000, actual holder envelope195.006985. Individual holders108.174217,151.592178,195.010155,238.428131,281.846100. The unpainted row container itself stays194.987305; actual boxes now follow the artwork. Holder top changes389.809570 to391.963776, primarily correcting vertical socket placement by2.154205 CSS pixels. The first holder remains37.578125 by31.585938 CSS pixels and the other widths remain37.565430, within transform rounding. No shell or control shrink. Exact index readback equals intended content with blob f479ea866ce6e77593750f7b75b104a7a3411301. Pages deployment succeeded: https://github.com/thefoundationsofgaming/kindling/actions/runs/49356549874.

The full suite was rerun against this deployed alignment commit: all150 seeded deals pass again,600 opening columns are pigment-pure, full Level4 castle clear again has813 legal dispatches,6144 legal guarded bites,zero blocked bites and zero remaining pixels. All813 dispatches leave other columns unchanged. Live populated queues, all six sprites, all seven requested viewport sizes and all35 dialog cases pass computed fit and no-scroll checks, including dialog buttons. Restart/cancel, synthetic loss charging once, zero-life rest lock and regeneration pass again; a sixth commitment is rejected without removing or committing a chip. Fresh-load resource timing still lists each of six photo sources once. A further240 draw/step cycles leave image construction,decode and bitmap creation at zero and cache counters unchanged. The busy-holder cached-mini-chip check still fails for the restored historical reason recorded above. Physical phone judgment remains outstanding.

## December 14, 2026: approved portrait hearth repaint

Owner rulings: "Fix it plz" and the art-pass workshop shell is canonical, with only its hearth region repainted. The stone arch grows directly from the plank wall without a lighter inset panel or side seams. Its rounded cap has breathing room beneath the carved frame. The complete fire is visible inside a proper firebox with a stone hearth floor. Five cream sockets with golden-brown beveled rims rest on a wooden rail below the fire. The owner rejected the landscape variant and supplied the corrected portrait. photo-3c63cf33.jpg remains retired and unreferenced, as does photo-9485735a.jpg. Do not import a rejected mini-chip holder renderer.

The exact corrected attachment is photo-857c60a6.jpg, 1024 by 1536 pixels, 332750 bytes, Git blob e4fd2e6fbd37324a070f9c06b9d8c0d70ff9d018. Uploaded directly without conversion. Both index shell load references use this path. The five manually measured source socket centers, rounded to native pixels, are [284,954], [398,954], [512,954], [626,954], [740,954]. These are manual artwork measurements, not automated segmentation or a claim of subpixel art measurement.

Implementation: retain the existing DOM, holder sizes and identities, resize-only shell cache and height-rounding compensation. Copy source rectangle [180,655,664,405] to [84.375,hearthTop,311.25,189.84375] at uniform 480/1024 scale. The taller repainted arch and lower rail need bankTop=hearthTop+205 instead of +137. Extend only the quiet queue-wall strip at source y1064, below the rail. The carved-frame crop and other shell structure are unchanged. No cover-fit crop is used: the portrait is cached at full stage width, with the existing resize-only composition and fractional height compensation. The arch, source frame, cubby cabinet and crimson panel stay in the composed stage. This is a repaint-specific mapping, not a new shell layout or gameplay renderer.

Live evidence on December 14, 2026: index implementation a45d4792d48f07812777d7231988b1918b321766 has exact blob 451e4eb81ca0c2deef978130f9dc1707fce6ff70. Pages run https://github.com/thefoundationsofgaming/kindling/actions/runs/49375548986 succeeded. Tests used same-origin frames, computed DOM bounds, main-world temporary instrumentation, actual dispatch and step calls, not canvas screenshots. The test code is not shipped.

At 390 by 844, before holder centers from a temporary reconstruction of the prior mapping were [108.174217,407.756760], [151.592178,407.756760], [195.010155,407.756760], [238.428131,407.756760], [281.846100,407.756760]. After centers are [108.164063,438.599548], [151.582031,438.599548], [195,438.599548], [238.417969,438.599548], [281.835938,438.599548]. Mapped painted anchors are the same x values with y438.599840. Computed alignment error is under 0.001 CSS pixel at this viewport; source artwork measurements remain rounded manual anchors. Holder bottoms are454.392517; queue begins36.979553 pixels below them. The painted cabinet begins664.274794. The rounded crown begins326.271196, below board bottom324.809570; firebox has no intersecting holder, queue, header, helper or footer. A naive bounding rectangle starting at source y655 touches the board by a fractional cache-rounding amount, but the painted stone cap starts below it at source y659.

All150 seeded deals pass, 50 each castle, dragon and boba, each with50 distinct supply signatures and maximum one planner attempt. Seed12345 is reproducible for all three. A complete Level4 castle clear used813 actual dispatches and6144 guarded legal bites, with813 commitment checks and813 arrival checks, zero blocked bites, zero pixels remaining, won true and10 lives. No pixel was manually cleared. Busy slot text30 matched its out-phase remaining30 and retained the restored radial pigment glow, with no mini-chip face. All four visible column runs remain pigment-pure.

Fit passes at390x844,320x568,375x667,430x932,768x1024,1280x800 and844x390. Scroll dimensions equal each viewport. Board, holders, queue, helper and controls remain inside; all six sprites are on screen and clear of live buttons. All35 dialog cases, five at each size, fit with buttons and no internal scrolling. Holder-to-queue gaps range24.589630 to45.396240 CSS pixels. Controlled fixtures pass restart cancel preserving Level4, fresh restart to Level1 and10 lives, deadlock spending one life once, sixth commitment rejection, zero-life lock and dispatch block, and five-minute regeneration. These are controlled regression fixtures, not natural-play difficulty evidence.

A fresh instrumented load decodes each of the six source images exactly once: shell, tile sheet, pose sheet, blue tile, castle and six-sprite sheet. Performance resources list each once. Counts remain unchanged after three level loads and120 post-startup step/draw cycles. Another120 cycles leave shell cache paint count8, depth-fade builds28 and ledge sheet paint count1 unchanged; the8 shell builds reflect prior deliberate viewport changes. There is no new per-frame decoding or slicing path in the source diff.

Not verified: subjective art blending, source-anchor visual perfection, actual iPhone12ProMax Safari, device browser chrome/safe areas, touch comfort and real-device performance. The owner is the visual judge. Retest https://thefoundationsofgaming.github.io/kindling/ with a fresh load, not an already open old tab.
