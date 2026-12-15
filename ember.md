# Kindling working snapshot

December 15, 2026. Bare smaller home controls seated on the existing painted top beam. Build autonomously and report each result. The physical iPhone remains the owner's visual verdict.

## Commits and rollback

Rollback: 77d6533e464ca087f947598954d6d357194648a6

1. b034ef7bdcbc9e89aa1ee428a8af53edbfa52c15: home CSS only, transparent bar and lives display, smaller glazed controls on the crop-derived beam, comfortable transparent targets.
2. e0c6a35d0bce5e2dc78fa0dd0afca1cecbfe1bb6: append owner ruling, delegated rules, exact formulas and isolated evidence to DESIGN.md. The complete 318813-character prefix is preserved byte for byte. The appendix has one fewer separating blank line than intended, with identical prose.
3. This snapshot is its own final commit. Its SHA belongs in the closeout report.

Source: https://github.com/thefoundationsofgaming/kindling/blob/b034ef7bdcbc9e89aa1ee428a8af53edbfa52c15/index.html
Canon: https://github.com/thefoundationsofgaming/kindling/blob/e0c6a35d0bce5e2dc78fa0dd0afca1cecbfe1bb6/DESIGN.md

## Exact rules

- Owner ruling: at 320x568 and 844x390, keep visible controls on the strip and let transparent 44px targets extend below it. Do not resize the home backdrop. This overrides only complete hit-box containment where the strip is too short.
- My delegated ruling, his to overrule: remove the brown lives pill and bar. All real top bar boxes have no background, border or panel shadow. Keep cream ink with soft black text shadow. Gear and sound have smaller pale white and amber glaze faces with a one-pixel amber edge. No brown replacement plates.
- My delegated ruling, his to overrule: paintShell starts the frame at cache y=58. fit uses min(1,width/480,height/720). The conservative beam band is calc(min(58px,12.0833333333vw,8.0555555556svh) - 1px). The inward pixel covers cache ceiling and home border stretch. Place the bar at top zero inside the home border, 8px side insets, 4px gaps, equal flexible outer columns and a 44px center. Lives left, gear centered, sound right.
- My delegated ruling, his to overrule: button hit boxes are 44px tall, gear 44px wide. Gear glyph 16px, sound 14px and lives 12px, formerly 17px, 17px and 13px. Sound width 70.96875px instead of 87.609375px; lives width 93.078125px instead of 112.5px. Faces inset 2px on each side, height min(40px,beam band minus 4px). Lives height uses the same cap. Normal title flow reserves max(44px,beam band) plus 10px; the existing short-wide title remains authoritative.
- My delegated ruling, his to overrule: only the home CSS block changed. Both scripts, markup, level top bars, room between levels, Daily and Stats geometry, level and rug doors, lives, saves, sound and all game systems are byte-identical to rollback. No new art, dependency or service worker. Credit remains Designed and Made by Relic & Ember Studios.

## Evidence

Pinned committed index exactly matches the intended 223748-character source. Removing the appended home CSS recovers rollback byte for byte. Both unchanged script bodies parse. Fresh full content was read before each commit and committed content read back after each. The CSS Pages deployment succeeded, and a credentials-omitted, no-cache fetch of the live HTML as text exactly matches the committed source. No live game document was run.

All seven rooms passed: 390x844, 320x568, 375x667, 430x932, 768x1024, 1280x800 and 844x390. Visible ink and glaze sit inside the measured top beam. Actual beam heights are approximately 46.668, 38.122, 44.756, 51.481, 57.547, 57.420 and 30.772 CSS pixels. Every gear and sound target is at least 44px. Bar, lives and button computed backgrounds are none with transparent color and no panel shadow. Pale glaze exists only in the smaller button pseudo-elements. No element collisions or text-box overflow; transformed source-derived fire rectangles are clear. The compact two short-strip faces preserve full-size invisible touch areas without changing the backdrop.

At every size, synthetic returning Level 21 enters home directly, labels the correct level and keeps ladder 20 and its sentinel. Settings, Daily, Stats, help and Gallery open their existing cards. Sound toggles preference, label and aria, stops ambient identity when off and restores the preference. Home identity is hearth. Play exercised with a fixture-only load spy calls level 21 and hides home. Nine lives show 5:00, then ten and FULL after the five-minute tick. Empty-memory welcome closes into home at Level 1. Synthetic level=11 passed the unchanged parser and actual match-three loader, bypassed home and preserved ladder 20. A separate synthetic save retained its cleared level 21 record, loss count, sound-off preference and unrelated sentinel unchanged.

## Isolation and limits

Prefixes were syntax-validated before frames existed. The inert host was example.com. Sandboxes allowed scripts without same-origin access; both storage objects pointed only to frame-local memory. CSP denied assets and connections. Asset bootstrap and frame scheduling were suppressed only in fixtures; dormant canvas pixel read and export methods were disabled there. Production source was not instrumented. No real save was inspected or run.

No screenshot or pixel-read judgment substitutes for the owner's view. Physical iPhone Safari, nonzero safe-area insets, actual speaker output, pleasing painted balance, full art bootstrap and complete gameplay remain unverified. This pass cannot retroactively certify earlier isolation incidents recorded in prior canon.

## Private-tab visual retest

Home: https://thefoundationsofgaming.github.io/kindling/
Mosaic: https://thefoundationsofgaming.github.io/kindling/?level=1
Match-three: https://thefoundationsofgaming.github.io/kindling/?level=11
Atelier seek: https://thefoundationsofgaming.github.io/kindling/?level=21
