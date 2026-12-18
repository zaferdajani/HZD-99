# Current comic/game consistency review — September 27

Reviewed all 32 existing pages as a visual sequence, with full-size inspection
of pages 20 and 27. This is a continuity audit, not a per-panel identity approval.
The reward manifest now keeps all seven candidate episodes in `draft` status.
Draft art remains in the public-facing reader source for review; it is not
automatically awarded as finished content.

## Fixed gameplay and verified behavior

The workshop battery must be found and cannot be spent on Servo. Ratchet grants
a separate spare exactly once and gives HZD-99 the permanent repair/Burst pack
as thanks on waking; the old purchase/backtrack is superseded. The quarry
contains raw rounded marble; Ratchet forges the blade. Ordinary machines can be
disabled and later cleansed without repeated payouts. The modular yard winch
has a telegraphed attack and persistent disabled/cleansed states. The first
guardian encounter is dodgeable on new saves. The maintenance passage reaches
TALLYMAN before the guardian, but its ring remains sealed until CHIME is silent.
Survivor histories now preserve the progress-sensitive greeting at the start
of the conversation. NULLFANG can visibly break the order once after the forge
and before CHIME; the bell visibly restores it. A purified Agent's network
stands down and stays down. Tests cover these behaviors;
drawings alone do not.

## Page changes still needed

| Page | Story beat | Remaining consistency work |
|---|---|---|
| 1 | Peaceful morning song | Match the peaceful city, train, work robots and Mother's broadcast to staged runtime assets. |
| 2 | Everyday cast and old-unit storage | Verify every cast design; implement or redraw the storage procession. |
| 3 | Deliberate sleep and blank wake date | Match cradle, attendant, label and broadcast cutover to the opening. |
| 4 | Command intrusion | Match citywide coercion and Ratchet's self-shutdown staging. |
| 5 | Reserve wake | Verify cradle geometry, reserve display and reaching motion. |
| 6 | Lamp, parts box and pouch | Implement the physical interactions or redraw as supported exploration. |
| 7 | Street repair machine | Match its design and compelled work/lunge behavior; it is not the yard winch. |
| 8 | Disable the winch | Modular machine exists; severed belt, scarf damage and wrist injury are not staged. Keep excluded. |
| 9 | Find Ratchet's own cell | Cell rules pass; drawer/pulley geometry and installation staging need matching. |
| 10 | Ratchet wakes | Match shutter, spanner, wrist release and spoken timing. |
| 11 | Pendant and receiver isolation | Pendant protection is canon; implement or redraw physical receiver disconnection. |
| 12 | Receive the Volt Pack gift | Redraw the obsolete purchase as Ratchet's one-way gift; match wrist handoff, repair/Burst explanation and pack appearance panel by panel. |
| 13 | Inherited marble and cave directions | Canon preserved; verify prop scale, map geography and current route. |
| 14 | Restore Servo | Spare-cell restoration passes; rigging/pulley assistance is not staged. |
| 15 | Guardian warning | Playable dodgeable encounter exists; align movement, damage and shelter geometry. |
| 16 | Escape under the claw | Prior hero-identity rejection remains. Replace against approved game references. |
| 17 | Speaker-free cave approach | Match cave entrance, signs and traversable platforms to the actual route. |
| 18 | Knock at the cave shelter | Add supported contact/knock scene or redraw around existing interaction. |
| 19 | Spend the pack charge | Real charged quarry interaction exists; align injury, charge meter and rock geometry. |
| 20 | Raw marble and wolf interruption | Raw pickup exists; carrying pose and temporary wolf interruption do not. Keep excluded pending revision. |
| 21 | Return the material | Real forge handoff exists; verify marble, workbench and return dialogue. |
| 22 | Shape the first sword | Forge requirement passes; match manufacturing stages and finished blade reference. |
| 23 | Cleanse the winch | Cleansing is implemented; the literal strand cut and arm-assisted lift differ. |
| 24 | Reach CHIME | Current numbering is stale: the playable route silences CHIME before TALLYMAN. Restage this page to the A8/A9 climb. |
| 25 | Silence CHIME | Match the instrument, attack, cell and final-note staging; CHIME names TALLYMAN below the quarry. |
| 26 | Reach TALLYMAN | Current art is not certified for this reordered beat. Match the sealed maintenance ring, GA1T/GA1D route and Agent identity. |
| 27 | Plan the cable rescue | Servo holding a cable and Ratchet buying one ring are not implemented. Restage the plan or implement it. |
| 28 | Cross the guardian's reach | Cooperative cable movement is not implemented. |
| 29 | A brief break in control | **Implemented, heard (owner, 2026-12-04: no sighting of him before A4).** After the forge, at A3's east end or under A2's climb, his roar breaks off in the lair and the bell answers from above the meadow, writing the order back; no body is shown. Costs no core, holds no input, fires once (`flags.nfBreak`). `tests/guardian-break.cjs`, `tests/nf-break.cjs`. |
| 30 | Purify TALLYMAN | The old CHIME placement is obsolete. TALLYMAN is an Agent, not the Meadow Sage; match the post-CHIME chamber and purification. |
| 31 | Open CHIME's case | Literal case-opening and climbing interaction are not implemented. |
| 32 | Catch and cliffhanger | Guardian catch/cable action is not implemented; illustrated arc still lacks its completed ending. |

## THE ROUTE RULING — September 30

The machine-readable story and runtime choose one causal Chapter One order:

> **GRAVEHORN → raw marble → forge the Purifier → CHIME → TALLYMAN → NULLFANG → optional Alpha**

Measured against the running game rather than read off the source:

```
progressGoal():       no bossHorn → defeat GRAVEHORN
                      no shard → free raw marble
                      no crystal → forge the Purifier
                      no bossChime → silence CHIME
                      no sageTame_GA1D → purify TALLYMAN (legacy flag)
                      then → face NULLFANG
gateDoors('CV3'):     forged blade reveals the ring; bossChime unlocks it
```

The guardian's own reward is never a prerequisite for the thing that makes the
guardian winnable. CHIME names its Agent, TALLYMAN; purifying that Agent points
back to NULLFANG. NULLFANG's fall opens
the grotto at the far end of the tunnel she already walked from the quarry.

**What changed to match it.** `docs/STORY_SCRIPT.md` §2.12–§2.16 were rewritten into
this order — the script had the Sage behind the lair and CHIME before it, and was the
document out of step. `docs/MANHUA.md` marks the ch1 redraw's pages p20–p26 STALE with
their new section mapping; refiring them is the STORY session's, with owner review.

**The draft reward set does not yet obey it.** In
`assets/manhua/revised-2026-09/`, the legacy “Sage” pages 23–26 precede CHIME
pages 30–32. `assets/manhua/chapters.json` preserves that sequence and obsolete
purchase-era pages 12–13. All affected chapters remain `draft`, which prevents
the runtime library from offering them, but draft status is not parity. Before
publication, redraw or exclude the contradictory pages, order CHIME before
TALLYMAN, name TALLYMAN as an Agent, and depict Ratchet's Volt Pack gift rather
than a purchase. Page 29's NULLFANG staging is implemented and tested;
cooperative cable movement (27, 28, 32) and the literal case-opening (31) still
have no game behind them.

## Production rules for the replacements

Use the approved current game references, never these proofs as anatomy masters.
Keep the visor, pointed ears, single-piece arms, mitten paws, scarf/cape and
equipment stage consistent in every panel. Preserve a silent hero's agency.
The causal order is settled (see THE ROUTE RULING, above): **GRAVEHORN → raw
marble → forge → CHIME → TALLYMAN → NULLFANG → optional Alpha**. Draw that
order; captions cannot repair contradictory actions.
Do not use a found sword in the quarry. Do not grant innate viral immunity.

After each replacement: record the image hash, exact reference assets, runtime
room and save conditions, corresponding behavioral test, and a game capture.
Review the complete page at phone size before marking its episode published.
No new images were generated as part of this audit. For this software release,
the owner's instruction that they will update the manhwa is followed: unfinished
episodes remain drafts until replacements satisfy the review. No generator choice
is required to deliver the chapter-loading system.
