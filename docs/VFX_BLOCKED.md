# Combat effects BLOCKED on art (the VFX rule, 2026-12-04)

The rule (owner, via GPT's review): *"No bare arc()/stroke() circles, smooth expanding ovals, outline glows, or scaled
single stills as final combat effects. A circle in collision math is fine. A debug guide is fine behind a debug flag.
Neither is player-facing art. Use approved authored frames for the warning, active effect, and decay. Code can place
and light artwork; it can't quietly substitute a primitive when art is missing. If the asset is missing or
unreadable, mark that move blocked rather than calling it done."* And: *"Don't remove a readable warning until the
replacement works."*

So every effect below still draws its old primitive as its readable warning, and is NOT done. `tests/vfx-primitives.cjs`
holds the line: the count of circles, ovals, radial glows and shadow blurs in js/ (docs/VFX_BLOCKED.json, 1077 on
2026-12-04 — menus and HUD included, so it is a ratchet, not a combat-only census) may only fall.

| move | what it draws now | the art that unblocks it | where |
|---|---|---|---|
| FURNACE CHOIR — Forge Hymn | two stroked orange arcs (the "orange circle") | GPT `fx.furnace.hymn_front`, `hymn_haze`, `hymn_break` (docs/logbook/web/forge_hymn.md) — wired, switches over the moment they are cut in | js/entities.js drawAbilities, js/furnace-fight.js fcDrawHymn |
| FURNACE CHOIR — fire breath | nothing (the move is not dealt until its art is in) | GPT `fx.furnace.breath_gather/beam/fork` + `furnace.sheet.fire_breath` (docs/logbook/web/fire_breath.md) | js/furnace-fight.js |
| FURNACE CHOIR — backdraft cone | a gradient-filled cone | an authored cone sheet (not yet briefed) | js/furnace-fight.js fcDrawFx |
| FURNACE CHOIR — the drop's lock | stroked ellipse + cyan brackets on the floor | an authored lock marker (not yet briefed) | js/furnace-fight.js fcDrawFx |
| every guardian but NULLFANG, the Alpha, GLACIERE, FURNACE CHOIR | shader "shock" ring, "gather" light round the body, "slash", "flash", landing "ground"/"cracks" | each guardian's own authored tell / strike / landing strips | js/boss-fx.js, js/fxgl.js |
| GLACIERE — lance tell | a radial glow at the horn tip | an authored horn charge (her thunder charge strip is the model) | js/glaciere.js |

GPT's MOTION_B Furnace and Glaciere effect PNGs were drawn by a script (`render_furnace_effects.py`: PIL ellipses and
lines) — they are the smooth ovals this rule forbids and are not wired.
