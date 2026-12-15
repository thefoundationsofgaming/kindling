# Kindling working snapshot

December 15, 2026. Smaller Daily and Stats doors aligned within the painted board window. These are Ember's delegated rulings, Relic's to overrule. Build autonomously and report each result. The physical iPhone remains his visual verdict.

## Commits and rollback

Rollback: 33fb53db50650ee009ec133e9f6fa5464e971c8b

1. fc509d5d8b5912d68b603f02992b1463ef562f85: home CSS only, smaller centered doors, crop-derived placement and compact short-wide title.
2. 7358807f021a29fb106365fa7638ab8340d4f7e4: append delegated rulings and evidence to DESIGN.md. Its complete 313185-character prefix is preserved byte for byte. The appendix matches intended prose with one fewer separating blank line.
3. This snapshot is its own final commit. Its SHA belongs in the closeout report.

Source: https://github.com/thefoundationsofgaming/kindling/blob/fc509d5d8b5912d68b603f02992b1463ef562f85/index.html
Canon: https://github.com/thefoundationsofgaming/kindling/blob/7358807f021a29fb106365fa7638ab8340d4f7e4/DESIGN.md
Home: https://thefoundationsofgaming.github.io/kindling/
Mosaic: https://thefoundationsofgaming.github.io/kindling/?level=1
Match-three: https://thefoundationsofgaming.github.io/kindling/?level=11
Atelier seek: https://thefoundationsofgaming.github.io/kindling/?level=21

## Exact delegated rules

- My delegated ruling, his to overrule: keep the same icons, labels, Daily genre and streak hints, glass, gilt and handlers. Both doors are 64px high with a 44px touch floor. Regular width is min(168px, calc(40vw - 12px)), centered about a 16px gap. Glyphs are 21px, labels 16px, hints 11px.
- My delegated ruling, his to overrule: follow fit and the actual native inner crop [100,164,822,466], not a guessed percentage. The crop maps to x 46.875 and width 385.3125 in the 480-wide cache. Its bottom is 58 + 505*(hearthTop - 58)/530. fit clamps picture height from 240 to 340 at 31 percent of logical height; hearthTop is 77.76 plus that picture height. Its scale is min(1, width/480, height/720). The actual crop overrides any nominal board-width shorthand in comments when deriving bounds.
- My delegated ruling, his to overrule: --board-floor uses the unscaled clamp 305.5071698113px, calc(29.5377358491svh + 76.8279245283px), 400.7901886792px. Narrow portraits use 63.647327044vw, calc(29.5377358491svh + 16.00581761vw), 83.4979559748vw. Height-limited stages use 42.4315513627svh. Regular door tops are that floor minus 74px.
- My delegated ruling, his to overrule: preserve side-by-side symmetry on short wide screens. At height at most 460 and width at least 600, width is calc(26.7578125svh - 9px), top is board-floor minus 70px and height remains 64px. Glyphs are 17px, labels 14px, hints 10px with 11px line height. Only the home title additionally compresses: absolute top 70px, font 18px, line height 20px, border 2px and centered. This clears the title above the pair without reducing targets.
- My delegated ruling, his to overrule: everything outside the home CSS block is byte-identical to rollback. Both scripts and all markup are untouched. So are the painted stage asset, top bar, level button positioning, rug doors, room between levels, lives, Daily, onboarding, sound and all game systems. No new asset, dependency, animation or service worker. Credit stays Designed and Made by Relic & Ember Studios.
- My delegated ruling, his to overrule: retain grouped formula and intent comments for the next pass. The painted visual balance belongs to the owner's phone verdict.

## Instrumented evidence

Pinned committed index exactly matched the intended 221690-character source. Both script bodies parse and are byte-identical to rollback. Fresh source was read before each commit and committed content read back afterwards. The CSS Pages deployment succeeded. A credentials-omitted, no-cache fetch of live HTML as text matched the intended source exactly. The live game document was never opened or executed.

All seven sizes passed: 390x844, 320x568, 375x667, 430x932, 768x1024, 1280x800, 844x390. Door widths respectively are 144, 116, 138, 160, 168, 168 and 95.34375 CSS pixels. Heights are 64 at every size, down from Daily 79 and Stats 66; both widths are smaller than baseline at every size. The pair is entirely inside the actual inner board window at every size. All home buttons meet the 44px floor. Pairwise control and credit rectangles, top bar, title, subtitle and source-derived fire bounds are clear. Element overflow was absent, including all six genre names with a synthetic 999-day streak. The expanded title check caught a subpixel landscape intrusion before commit; moving its top to 70px cleared it.

Returning Level 21 enters home directly, retains ladder 20, routes Play to 21 and hides home. Daily, Stats, help, Gallery and settings open their real existing cards. Sound toggles its preference and aria state and restores them; home ambient identity remains hearth. Empty memory saves show welcome, then home and Level 1. A synthetic level=11 query passes through the unchanged startup parser and actual loader, enters match-three and bypasses home without changing the returning ladder. These are routing checks, not completed games.

A separate synthetic returning save retained ladder 20, cleared record, loss count, sound-off preference and unrelated sentinel. A fixture-only nine-life clock showed 9/10 and 5:00, then 10/10 and FULL after one five-minute tick, at all seven sizes. No real save was inspected or run.

## Isolation and limits

Every isolation prefix was syntax-parsed before creating any frame. Frames allowed scripts but no same-origin access, so their origins were opaque. Local and session storage pointed only to frame-local memory. The inert host was example.com. Asset bootstrap and automatic frame scheduling were suppressed only inside fixtures; paintShell's actual geometry statements were retained without canvas pixel reads or exports. Play routing used a temporary fixture-only load spy; the jump test used the unchanged loader. Production rendering and storage code were never replaced.

Physical iPhone Safari, nonzero safe-area insets, painted aesthetics, visual comfort, actual speaker output, full art bootstrap and complete gameplay remain unverified. No screenshots or canvas judgments stand in for that verdict. Main and query links above are for the owner's private-tab visual retest.

The earlier home-dress incident recorded in prior canon and snapshot history is not erased by this pass. This pass performed no real-save inspection and cannot retroactively certify that earlier run.
