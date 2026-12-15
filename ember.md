# Kindling working snapshot

December 15, 2026. The between-levels room now wears the levels' existing painted house. Relic asked for the same wood grain, look and feel. Ember's delegated rulings remain his to overrule. Build autonomously and report each result. Physical iPhone pixels remain his visual verdict.

## Commits and rollback

Rollback: 4c9d6cce70e78af7dc234723c7fb8c0e27a9062e

1. 78c2184eb4ef2ff6fe86a634ca4102373a76c1f6: share the painted shell cache, existing banner glaze and gilt rim with the room.
2. bd88491c3b1d7dc05ebdbdb8018715848194ed8e: append delegated rulings, unchanged boundaries and instrumented evidence to DESIGN.md. Its entire prior prefix is preserved byte for byte.
3. This snapshot is its own final commit. Its SHA belongs in the closeout report.

Source: https://github.com/thefoundationsofgaming/kindling/blob/main/index.html
Canon: https://github.com/thefoundationsofgaming/kindling/blob/main/DESIGN.md
Live: https://thefoundationsofgaming.github.io/kindling/

## Same house, existing art

Ember's delegated ruling, Relic's to overrule: the source of truth is the actual painted stage used by all six genres. A shared CSS property initially points to photo-732be0a7.jpg. The existing paintShell resize export updates that property once for both game and room. The original painted wall, arch and hearth are reused as a whole composition within the room bounds. No new crop asset, invented grain, art dependency or procedural stand-in was added. The separate room-only CSS grain is gone.

Ember's delegated ruling, Relic's to overrule: the room title joins the existing level-control fired-glass CSS and banner face. The room rim and title share the banner's four gilt edge colors. Borders and shadows are existing language, not a new painted imitation. The loss panel remains outside these selectors. This is source-level and computed-style sharing, not proof that the room looks right on Relic's iPhone.

Ember's delegated ruling, Relic's to overrule: no new clear-time work. The same existing resize export is published to a root CSS variable instead of the game alone. No new canvas allocation, export, scheduler, listener, animation loop or asset path. Browser compositing cost and modest-phone transition timing still require physical-device judgment.

## Room rules stay shipped

One win panel is the between-levels room. Cleared level and genre, active clear time, first keepsake or actual improved-best badge, booster progress and next tool, and next level/genre in its ink remain unchanged. The first badge hides on non-improving replay. No extra celebration, pressure, shop or forced dismissal is introduced. Tools still earn one charge every three clears in Tongs, Hammer, Lantern, Bellows order, capped at three each.

Next uses the original handler and advances/saves immediately even with a gift undismissed. Home parks actual win nodes and returns to the hub; hub Play restores them. Daily starts directly, and its exit or inherited completed-attempt Next restores the parked endless win. Restoring does not re-award, re-record or advance. Parked state remains session-only. Gifts keep their existing once-only presentation and dismissal. The small loss panel stays unchanged.

Ember's delegated ruling, Relic's to overrule: keepsakes scroll above always-visible doors. Next stays at least forty-eight pixels high; Home and Daily at least forty-four. Reduced-motion settings remain authoritative. The shared sound switch still mutes; the current genre tone continues through the win panel, with inherited hearth tone on Home.

Next-up inks remain amber #fcbe08, red #f1281e, teal #17dabb, violet #d83ef7, rose #f87c97 and blue #027def. Cream #fbe0aa remains in the palette.

## Protected foundations

Ember's delegated ruling, Relic's to overrule: nothing else moves. Single inline HTML/CSS/JS static game, no dependencies, no service worker. Endless sixty-level cycles of mosaic eating, matching kiln, atelier seek, memory pairs, spot the difference and forged mosaic repeat with capped difficulty. Ten lives, one per five minutes; forgiving slips; simulation timers; minimum-ten mosaic law; boosters; Daily; onboarding; stats and milestone gifts; records; gallery pagination; hub; retryable loading errors; restart confirmation; saved progress; ambient recipes and lazy loading stay intact. Credit remains Designed and Made by Relic & Ember Studios.

## Evidence from this dress pass

Fresh source was read before each commit and the changed files read back afterward. Source is 215050 characters, compared with 214667 at rollback. Both production scripts parse. Reversing eight focused replacements reconstructs the complete original source exactly. All other segments, including puzzle algorithms, audio recipes, storage and room routing, are byte-identical. Asset references and frame-scheduler occurrences match rollback. Newly written text has no em or en dashes.

Testing used an inert manifest page with isolated srcdoc frames. A frame-local in-memory store was installed before game scripts, with a synthetic displayed-Level21 save and unrelated sentinel. Relic's real save was never read or modified. Asset bootstrap and frame scheduling were suppressed. Dormant raster read/export operations were disabled only in fixtures; no canvas screenshot or pixel read was used. No test page was published.

- An actual terminal-state matching clear opened the room with Level11, Matching kiln, 1:05, first keepsake, Tongs progress and red Level12. It was not a full player clear.
- Computed room backdrop equals the game backdrop; computed rim equals the banner rim; computed title glaze equals the banner glaze. Initial asset sharing was exercised; the resize-cache publication is verified by the focused source change, not by exporting pixels in a fixture.
- First-record, non-improving replay and improved-best badge cases passed. Genre facts and next-up inks passed at displayed levels 1, 10, 11, 20, 21, 30, 31, 40, 41, 50, 51, 60, 61, 300 and 301. These were presentation-state fixtures.
- Home and Daily exit restored the exact original room nodes and preserved the synthetic bag without advancing. A gift dismissed once and did not recur. Next also advanced to internal eleven and saved it with a gift still undismissed. Loss DOM stayed identical.
- Twenty-four grouped gifts passed bounds, text overflow, overlap, door visibility and touch-size checks at 390x844, 320x568, 375x667, 430x932, 768x1024, 1280x800 and 844x390. Next measured forty-eight pixels; both doors forty-four. Only keepsakes scrolled where needed.
- Original and changed fixtures produced identical synthetic startup saves, lifecycle results, lazy token/painting counters and inherited error-surface text. Token and painting counters stayed at zero in the targeted no-bootstrap tests. This is not a new full asset-bootstrap test.
- Reduced-motion settings removed gift animation. A mocked audio graph confirmed the matching tone identity survives the panel and the sound toggle performs immediate cleanup. No acoustics were measured.
- A short isolated idle sample added zero room animations, graph builds or scheduled frames. The frame scheduler was stubbed; this is not a physical-device frame-time benchmark. Source inspection confirms no added per-frame path or clear-time raster work.

The live index fetched without executing the game matched the committed source exactly after the dress deployment. GitHub Actions showed successful Pages deployments for source and canon. The closeout report checks the final snapshot deployment separately.

Unverified: physical iPhone pixels, font rendering, composition, warmth, exact visual match, touch feel, acoustic comfort and modest-phone transition/frame timing. Full six-genre player clears, native art bootstrap and every inherited error branch were not rerun in this dress pass. Untouched-source identity is regression evidence, not a claim to have played every path. The iPhone visual verdict remains Relic's.

## Live retest links

Main home: https://thefoundationsofgaming.github.io/kindling/
Chapter crossing: https://thefoundationsofgaming.github.io/kindling/?level=10
Seek crossing: https://thefoundationsofgaming.github.io/kindling/?level=20
Forged crossing: https://thefoundationsofgaming.github.io/kindling/?level=60

The room appears after a clear. Ordinary play links use the player's normal save when opened. Instrumentation never opened a running top-level game against that save.
