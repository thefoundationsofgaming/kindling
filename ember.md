# Kindling working snapshot

## December 15, 2026: home hearth shipped

Relic's fresh Go approved a proper home screen in Kindling's cozy theme. His approved door set is Daily, Stats, How to Play and Gallery around the large current-level button. Lives, settings and sound are above it. All design choices below are Ember's delegated rulings, his to overrule. The phone remains the visual verdict.

## Commits and rollback

Rollback before this work: be79f9fab100b92b773054b3ec27f69284f10064

1. a0722a829f2d98ca5868118c14b4e2281b16b916: home hearth source and targeted routing hooks.
2. c90847ba958ed14a3e60ccd8eb887f3d1f74f056: forward the original home sound event to the existing sound gate. A synthetic click could not unlock or resume audio, so that was corrected before closeout.
3. 9de8ca65eb464e766cbede90012914a068fdefb8: append-only home rulings and boundaries in DESIGN.md. Its entire previous prefix was preserved and read back exactly.
4. This snapshot belongs in its own final commit. The closeout report supplies that commit SHA.

Source: https://github.com/thefoundationsofgaming/kindling/blob/main/index.html
Canon: https://github.com/thefoundationsofgaming/kindling/blob/main/DESIGN.md

## Exact home rules

The normal front door is a CSS wood-grain home hearth, warm painted-feel plaques and fired-glass light. No new images or dependencies. No coins, shop, currency, ads, reward videos or pressure clutter. The large Play button shows the current displayed level and the exact genre name, with its genre ink, then calls the existing board load path.

The top bar mirrors the inherited life state and regeneration countdown and adds FULL at ten. Settings opens the existing settings card. The sound toggle invokes its existing handler with the original event so its gesture gate remains intact.

Daily shows today's UTC genre and the inherited participation streak. It opens a wrapper containing the exact existing Daily card and both its actions. Stats, How to Play and Gallery open their existing dialogs. Nothing was removed from those cards.

Fresh saves see the shipped one-time welcome above home, then home. Existing saves see home without another welcome. Genre hints are still triggered only on board entry. Valid level and lvl links bypass home. The inherited startup parser is unchanged, including its invalid-link fallback.

Settings offers Back to home. Exit closes other cards, invalidates in-flight room work, and restores the endless level when leaving Daily without advancing or writing the ladder. A new board entry hides home before the inherited load path. The win panel and Next stay as they were; there is no separate between-levels screen.

Home selects the shipped quiet hearth ambience and skips all board step and draw calls. Entered boards select their existing genre room. Sound controls all audio and the existing background and interruption behavior remains. Home pause prevents a hidden puzzle timer or animation from advancing.

Home touch targets are real viewport sizes instead of the scaled board targets. Short landscape puts the doors in two side columns around Play. Every added function has a JSDoc intent header and focused invariant comments. No test hooks ship.

## Verification and its limits

Fresh content was read before every commit and each committed file read back afterward. Both inline scripts parse. The original source has 200371 characters and corrected source has208005. Reversing the focused hub edits reproduces the complete rollback index.html exactly. The sound follow-up differs only in original-event forwarding. No extra em or en dashes were introduced. Existing algorithms, tuning, card contents, audio graph recipes, loader bodies, error branches and Next handler are byte-identical.

Initial implementation Pages deployment succeeded at https://github.com/thefoundationsofgaming/kindling/actions/runs/49640966277 . The corrected implementation deployment succeeded at https://github.com/thefoundationsofgaming/kindling/actions/runs/49641639603 . A no-store fetch of deployed index.html exactly matched the corrected committed source. The final report records snapshot deployment too.

Instrumentation used an inert manifest page with isolated frame-local in-memory localStorage installed before any game script. No inspection page ran on the owner's real save. The real game was never opened as a running top-level page. No actual save content was read. Synthetic save patterns represent the supplied displayed-Level21 context, not an inspected copy of that save.

Targeted fixtures suppressed asset bootstrap. Deployed-source native-startup fixtures stubbed only the two bootstrap loaders and disabled frame scheduling. Dormant raster export and read methods were disabled in fixtures only because browser inspection guards reject their presence. Production raster code remains unchanged. Verification used DOM rectangles, state, counters and controlled failures, not canvas screenshots or a visual pixel judgment.

Verified in these fixtures:

- Native startup: fresh welcome, dismissal to home at Level1, existing-progress home at displayed Level21 with Atelier seek and no welcome. Both original bootstrap loader invocations were retained. Home requested no seek painting or tokens.
- Correct current level and genre. Matching entry uses the actual load path. A displayed21 seek entry calls the painting and shared token loaders once each.
- Daily, Stats, How to Play and Gallery doors open and close their existing cards. Settings opens and closes. Daily hint matches a two-day participation streak, including a recorded loss, as inherited.
- Life regeneration gives nine lives after one tick from eight, then10 and FULL after the final tick.
- Native level11 jump bypasses home while the saved ladder remains20. A simulated terminal matching win opens the inherited win panel; actual Next loads displayed12, saves internal11 and stays on the board. This is a terminal-state fixture, not a full player clear.
- Back to home restores hearth without advancing the ladder. Home frame calls neither step nor draw. All six board room identities are correct.
- Original sound-event identity is preserved. A deterministic audio ownership shim built hearth, resumed hearth, matching and hearth graphs; mute stopped and disconnected all four and left no current or retiring graph. This verifies control routing and cleanup, not physical sound or new native audio rendering. The shipped graph recipes were not edited.
- A controlled seek painting rejection keeps its retryable no-life-spent error. Returning home preserves supplied ladder, records, losses, tools and Daily values byte for byte. Life refresh and onboarding/ledger initialization retain their inherited writes.
- Deployed-source home bounds, pairwise overlap, text scroll dimensions and touch targets pass at390x844,320x568,375x667,430x932,768x1024,1280x800 and844x390. All measured home controls are at least44 CSS pixels, with no measured overlap or text overflow. No fixture errors were reported.

The home feature adds zero asset requests. Existing lazy loader bodies and error branches are identical; the exercised seek entry still invokes the same two loaders. This is targeted invocation/source evidence, not a complete new network benchmark or every-genre playthrough. No inherited gameplay was retuned or reimplemented.

## Inherited laws retained

The endless repeating60-level cycle is mosaic eating1-10, matching11-20, seek21-30, memory31-40, difference41-50 and forged mosaic51-60, repeating forever with capped difficulty. Ten lives maximum, one per five minutes. Five forgiving misses then one life on the sixth in seek, memory and difference. Existing timers and minimum-ten law remain.

Tongs, Hammer, Lantern and Bellows earn one charge every three endless clears, capped at three each. Daily keeps its UTC date seed, rotating genre, first finished attempt and participation streak. Onboarding, hints, stats, milestones, records, twenty-item gallery pagination, reduced motion, retryable loading, level links and warm restart confirmation remain. No new storage key, migration, service worker or dependencies. All core inks and board fit law remain. Designed and Made by Relic & Ember Studios.

## Retest links

Home: https://thefoundationsofgaming.github.io/kindling/
Mosaic: https://thefoundationsofgaming.github.io/kindling/?level=1
Matching: https://thefoundationsofgaming.github.io/kindling/?level=11
Seek: https://thefoundationsofgaming.github.io/kindling/?level=21
Memory: https://thefoundationsofgaming.github.io/kindling/?level=31
Difference: https://thefoundationsofgaming.github.io/kindling/?level=41
Forged mosaic: https://thefoundationsofgaming.github.io/kindling/?level=51

## Relic's iPhone is the verdict

Still unverified on the physical iPhone: painted feel and visual balance, Safari chrome and safe-area behavior, physical touch, native speaker warmth, gesture unlocking, interruption and background return, real mobile performance and long-session comfort. DOM fixtures are not that verdict. A complete new full-art end-to-end playthrough of every inherited genre was not part of these targeted probes.
