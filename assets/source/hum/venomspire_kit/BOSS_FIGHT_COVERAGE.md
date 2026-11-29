# THE HUM: boss-fight coverage and acceptance

Cross-check this source-based checklist against all reachable states at current HEAD. Preserve existing timing, rules and cues before proposing new moves. None of these fights was playtested as part of this ZIP.

| Encounter / source | Existing coverage to preserve |
|---|---|
| **Venomspire** · `js/venomspire.js` | Dormant/notice, idle/walk/turn; tail telegraph, stab hit/miss, stuck/weak point, pull/recover; claw grab miss, hold, escape and held sting; pincer sweep and rear tail lash; burrow, underground tracking, emerge tell/strike, surfaced opening; sand wave and recovery; phase break and fury triple-stab; armor/weak-point cues, daze, defeat/purification and stinger reward. |
| **Waxward** · `js/hum-bosses.js` | Guard/head shield, weak-point cues, notice/idle/walk/turn; ram tell/charge/skid/stuck, wax seal and sting follow-up, headbutt, wing buzz, rear sting, lift/hover/slam; phase change, spent openings, daze, down/leave and seal progression. Wings should fold and deploy without chroma holes. |
| **Widowloom** · `js/widowloom.js` | Dormant/notice, turn/roof roam; drop/hang/bite/flick and recovery, climb; fall/winded/righting; line-up/string/web lay/wrap, descend/prowl/stab; vulnerable windows, daze, down/leave and seal progression. Hourglass reads in both upright and inverted poses. |
| **Smoker** · `js/smoker.js` | Stand/walk/backstep; censer swing, smoke puff, hook; smoke-bank tell, lurk, lash/retract; censer weak point and bared stun/regather; shove defense, phase-two gasp, lock and purification/Carrier Note. Match censer and chain to hit timing. Smoke is a separate runtime effect, not painted into the sprite. |

Regular enemies get their own states, not copied boss trees: worker group dart, lancer aim/dive/stuck, nurse heal/lift, grub wax spit, dangler drop/swing/thread cut, spiderling crouch/pounce. Wick is an NPC: verify rest/talk and matching scale, not combat.

## Definition of done
- Maintain a per-state record: trigger, visual cue, active hitbox/effect, defense/vulnerability rule, recovery/interrupt, final implementation, test evidence. Account for all current reachable states, including off-screen transitions.
- In game, show movement and both facings, each attack's tell → active frames → recovery, the hit and miss paths, applicable dodges/escapes, defensive windows, weak-point hits, stuns, phase transitions and reward. Check full-size and gameplay zoom. Never suppress fallbacks before sprite initialization succeeds; keep runtime VFX separate from source art.
- Run `npm test -- hum-bosses hum-foes hum-world venom` and separately `npm test -- boss-ladder` after integration; confirm names in current `tests/run.cjs`. Capture representative tells, hit frames and weak-point windows. Explicitly report uncovered states, missing assets and tests not run.
