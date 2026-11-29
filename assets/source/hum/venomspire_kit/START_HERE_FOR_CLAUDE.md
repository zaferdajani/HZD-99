# Venomspire: articulated art source

This kit replaces the six-piece sheet as the source for an articulated rig. The original plate and six-piece sheet are included as visual references, not interchangeable rigs. Use the 12 PNGs in parts/ (RGBA) or the exact #FF00FF one-row sheet. Redrawn arm/leg parts are resized to approximate reference proportions; do not assume pixel-exact fits or final pivots.

## Sheet order and instance map
| Order | Sprite | Use |
|---:|---|---|
| 1 | head | one head |
| 2 | back | one closed seven-band body |
| 3 | tail_link | six separately posed instances before the telson |
| 4 | telson | one, no baked venom drop |
| 5–9 | claw_upper_arm, claw_forearm, claw_palm, claw_upper_jaw, claw_lower_jaw | two copies of each, independently posed near/far. Open/close jaws separately. |
| 10–12 | leg_upper, leg_lower, foot | eight copies of each, four near and four far. Use separate positions and layer order. |

These 12 reusable part types form 43 independently placeable sprite instances: 2 body pieces, 6 links + telson, 2 × 5 claw pieces, 8 × 3 leg pieces. Duplicate on the rig, not on the source sheet. Fit each bronze center to its partner's capped end; place the palm's jaw pivots separately. Set near/far occlusion and tint at runtime. Limb bones use their own pivot at a joint; avoid stacking duplicate exposed rings visibly. The head/mouth and telson/stinger stay together in this art; effects such as venom remain separate.

## Integration and acceptance
Inspect current HZD-99 source first, including js/venomspire.js and the Hum sprite contract. The originally checked procedural renderer has five plated tail links + telson, not the six specified in the visual brief. Fit all six visual pieces without silently changing the authored sting path, hitbox, or timings. Don't substitute the still for the live boss. Check claw reach, hold and escape, planted feet, independent near/far movement and readable attacks at game zoom. Demonstrate telegraph, hit/miss, recovery, weak-point opening, daze, phase change and defeat/reward in-game. Preserve the earlier boss-fight checklist for the other characters. No gameplay code or completed animations are in this ZIP.
