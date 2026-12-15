# Kindling working snapshot

December 15, 2026. Lower the level door beneath the hearth and move How to Play and Gallery onto the red rug. These are Ember's delegated rulings, Relic's to overrule. Build autonomously and report each result. The physical iPhone remains his visual verdict.

## Commits and rollback

Rollback: 89de75fe3603755cac3a734e3a77923a56338208

1. 8a8bfd5dc922c913fd3079d8eaf8531dfbf3b561: home-scoped CSS only, with hearth-derived positioning and compact rug doors.
2. a3610b21780b73cf35f17efae8d178481b57ba82: append six delegated rulings, instrumentation and limits to DESIGN.md. Its complete 305713-character prefix is preserved byte for byte. The new appendix matches the intended text with one fewer separating blank line.
3. 4a34bddb03afc1aee3a2ac89951a5209495c1d36: clear the unchanged title above Daily and Stats on short wide screens.
4. 67fa660a2f58a43ed0beae0f8dc97d0917507dc2: append the superseding wall-door anchor and expanded decoration checks without altering any prior canon.
5. This snapshot is its own final commit. Its SHA belongs in the closeout report.

Source: https://github.com/thefoundationsofgaming/kindling/blob/4a34bddb03afc1aee3a2ac89951a5209495c1d36/index.html
Canon: https://github.com/thefoundationsofgaming/kindling/blob/67fa660a2f58a43ed0beae0f8dc97d0917507dc2/DESIGN.md
Main screen: https://thefoundationsofgaming.github.io/kindling/
Mosaic retest: https://thefoundationsofgaming.github.io/kindling/?level=1
Atelier seek retest: https://thefoundationsofgaming.github.io/kindling/?level=21
Memory pairs retest: https://thefoundationsofgaming.github.io/kindling/?level=31

## Exact layout rules

- My delegated ruling, his to overrule: place Play below the full measured hearth, not just the flames. paintShell's hearth begins at 77.76 plus the picture height clamped from 240 to 340, and ends 189.84375 later. CSS follows fit's width, height and unscaled cases. The regular gap is eight pixels after the conservative hearth-floor model. The short wide grid sits at that floor. The actual crop and home border rounding leave positive measured clearance at every tested size.
- My delegated ruling, his to overrule: put both lower doors in a 48-pixel bottom row, icons inline, existing labels and handlers intact. The row's bottom is max(10px, safe-area-inset-bottom) plus 22px. The credit is fourteen pixels high at max(10px, safe-area-inset-bottom), leaving eight pixels between it and the row in the zero-inset fixture.
- My delegated ruling, his to overrule: Daily and Stats stay on the wall at 29 percent, or 33 percent on short wide screens. The top bar is untouched.
- My delegated ruling, his to overrule: shrink gaps and text rhythm, never hit targets. The regular Play oval is at most 300 wide and 118 tall. It is 84 tall on screens at most 620 high. At most 460 high and at least 600 wide, it is a 56-pixel two-row grid with level and genre on the first row, Play on the second. Rug controls remain 48 high.
- My delegated ruling, his to overrule: CSS-only home dressing remains the invariant. Both scripts, every markup byte, game system, handler and art asset are unchanged. No new dependency, service worker or animation. The room between levels is untouched. Credit remains Designed and Made by Relic & Ember Studios.
- My delegated ruling, his to overrule: keep additions grouped and commented for the next style iteration. The phone's visual result belongs to Relic.

## Evidence

Pinned source readback exactly matched 220078 characters. Removing the 3347-character addition recovers rollback index.html byte for byte. Both production script bodies parse and are identical. Fresh source was read before each commit and committed content read back after each. The source Pages deployment succeeded; the live HTML fetched as text matched the intended source exactly. No live game document was opened for that check.

All seven exact sizes passed bounds, pairwise control and credit overlap, element overflow, text Range overflow and the forty-four-pixel floor: 390x844, 320x568, 375x667, 430x932, 768x1024, 1280x800 and 844x390. Full hearth bottom to Play top, respectively: 478.42 to 491.06; 353.49 to 366.47; 414.73 to 427.83; 527.79 to 540.64; 584.47 to 597.03; 514.45 to 527.59; 273.31 to 278.94. Units are CSS pixels. Those boundaries derive from production crop metadata, not screenshots or pixel samples. Expanded decoration bounds caught a short-wide title intrusion in the initial wall-door position. The superseding 33 percent anchor leaves about fifteen pixels between the title bottom and wall-door tops at 844x390. All seven fixture checks were rerun after that correction, with top-bar, title and subtitle rectangles also checked against the doors. Level and genre labels in their correct inks also passed text-range checks at levels 1, 11, 21, 31, 41, 51 and 301 on both the smallest portrait and short landscape.

Fresh memory storage showed Level 1 Mosaic, ten lives and FULL, welcome then home. Returning Level 21 entered home directly. Daily, Stats, How to Play, Gallery and settings opened their existing cards. Play entered the current Level 21 seek loader; returning home did not advance it. Sound off and on changed labels and enabled flags correctly; the home tone identity remained hearth. A synthetic query reached the unchanged startup parser and started Level 31 Memory pairs with home bypassed. Fresh onboarding still offered its inherited welcome card. These are routing checks, not completed puzzle plays.

A synthetic returning save retained ladder, records, losses, sound-off preference, nine-life timestamp and an unrelated sentinel at home entry. Its label showed nine lives and 5:00; advancing only the fixture timestamp through one five-minute tick restored ten and FULL. Other seeded values stayed intact. Additive onboarding and hearth history were the inherited behavior. No real save was inspected, read or run by this task.

## Isolation and durable caution

Every isolation prefix was syntax-parsed before creating its frame. A sandbox allowed scripts but not same-origin access. Both storage properties pointed only to frame-local memory, the fixture CSP denied network access, and the parent was an inert image document. Art bootstrap and automatic scheduling were suppressed; dormant pixel reads and exports were disabled in memory only. No canvas screenshot or pixel read was used. Production asset logic is unchanged.

The earlier home-dress task had a prefix syntax fault and reached the real saved home. It was removed without playing a level or deliberately editing the save. That incident remains in DESIGN.md and the prior snapshot's commit history. This task's properly isolated fixtures do not erase it or retroactively certify the earlier run. No further real-save inspection was made.

## Limits and next visual verdict

The exact rug-edge aesthetics, physical iPhone pixels, Safari behavior, nonzero device safe areas, legibility in its lighting and speaker output remain unverified. Safe-area-aware positioning is written, but real device insets were zero in the browser fixtures. The full art bootstrap, every error branch and full gameplay were not rerun; their source is byte-identical. The main screen and query links above are for the owner's visual retest, preferably in a private tab so the normal saved game stays quiet. No gameplay change is authorized by that retest.
