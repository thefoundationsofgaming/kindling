# Kindling

A standalone, portrait, touch-first casual puzzle game for Relic & Ember Studios. Working title, subject to change. Separate from gKILN.

## Play

Open https://thefoundationsofgaming.github.io/kindling/ on a phone or desktop. Tap a colored ember stack to send its swarm to eat matching pixels. Each swarm holds one of five white slots until it returns through the kiln. A sixth swarm must wait. Clear the picture, then choose Next picture. The three hand-authored pixel maps are a castle under a full moon with aurora, a sleeping dragon, and a boba tea cup. The pictures repeat after the third, while the level number keeps growing.

The gray 3x button toggles faster animation. The settings gear opens the About panel. Booster buttons and sound are placeholders. There is no audio playback yet. Progress saves the current level locally after advancing, not partial bites. If browser storage is unavailable, the game remains playable but cannot remember progress.

## Structure and editing

- index.html contains the responsive CSS shell, semantic controls, and commented JavaScript simulation and drawing functions.
- mockups/ is the canonical style bible. The attached JPEG references were decoded into PNG images for these filenames.
- DESIGN.md records append-only owner rulings.

No packages, frameworks, remote fonts, analytics, services, compilation, or runtime dependencies. GitHub Pages serves static files directly from main at the repository root. For local editing, open index.html in a browser. Edit COLORS and MAPS to tune palette and pictures. A dot in a pixel map is empty wood. Digits select one of six colors. Each nonempty pixel contributes exactly one to its color stack. Simulation owns state; drawing must not mutate it. Dispatch reserves a slot atomically; returning swarms still occupy their slot.

Read-only instrumentation: window.kindling.snapshot() reports level, remaining pixels, per-color counts, active swarm phases, win state, and event counters. It does not solve a level or mutate progress. Verify by real clicks and inspect counters between actions.

## Roadmap

1. Ember Feast: playable foundation, polish sprite travel, improve all three pictures and add painted assets later.
2. Match-3: an 8 by 8 bead grid with adjacent swaps, matches, ember sparks, gravity, cascades, move limits, and score targets. Not built in this pass so the first mode gets priority.
3. Hidden object: painted ashen scenes rekindle from burned gray into color as objects are found. No stub scene is shipped because the painted artwork does not exist yet.
4. Creation mode: unlock at a certain level, with the threshold still to be decided. Players turn a photo from their device into a playable pixel puzzle. Photos must never leave that device. Shareable puzzles come later with an explicit design and privacy pass.

## Test scope

The browser implementation is designed for iPhone Safari and desktop mouse input. Real iPhone Safari hardware testing remains a separate manual step. The code uses standard Canvas, dialog, requestAnimationFrame, and localStorage. There are no accounts, network uploads, purchases, or external calls in gameplay. Motion reduction disables CSS pulses; swarm travel remains animated. Sound is a placeholder. The illustration is intentionally code-drawn tonight, not painted production art.

## Visual fidelity review

The mockups are the target, not an approximate theme to replace. The code-art pass now uses denser shaded castle pixels, darker moonlit sky, aurora ribbons, layered warm plank grain, a segmented brick kiln rim, cream inset slots, little ember pyramids above brick count bases, and more detailed leather, iron, steel, and lantern booster drawings. The shell keeps the amber gear, red center pill, gray 3x control, deep-red footer, amber rings and green plus badges.

This is not an exact visual reproduction of the mockups. Painted wood knots, sculpted brickwork, individually illustrated ember characters, ornate botanical trim, rich lighting and the detailed landscape still need the painted-asset pass. Dragon and boba pictures remain simple pixel studies. The game has six color stacks in two rows of three rather than the reference's seven pictured stacks, because gameplay requires one stack per unique palette color. These are known fidelity gaps, not a declaration that the visual acceptance bar is met.

Live browser checks cleared all three pictures, observed five busy slots and rejection of a sixth dispatch, saw the win overlay and level advance, and confirmed persistence across a reload. A 390 pixel wide embedded browser layout had no horizontal overflow and kept its footer inside an 844 pixel viewport. Actual iPhone Safari hardware is not tested. Canvas appeared black in a task screenshot, so gameplay was checked through DOM and read-only counters instead. Screenshot evidence must not be used to claim the canvas artwork matches the references.
