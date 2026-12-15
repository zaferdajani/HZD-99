# CLAWBYTE — THE STORY SHEET

One row per story beat, in canon order (`docs/STORY_CANON.md` rules; this sheet
is what the game enforces). The machine-readable copy is
`tests/story-sheet.json`, and `tests/story-order.cjs` walks the real build
against it on every suite run:

- every beat has a room, a speaker, what the speaker knows and **who points the
  player there** — that column is never empty;
- the room graph is walked through the production gates only
  (`checkTransitions`, `gateEnter`, each beat's own predicate), twice — greedily,
  and on the route the Meadow Sage gives — and a beat that becomes possible
  before its **required flags** fails the suite;
- every line is evaluated at the moment it is said and may only name what the
  player has already met, or what that line itself introduces.

Change a beat in the game → change its row in `tests/story-sheet.json` → copy
it here → re-sync `docs/STORY_SCRIPT.md`, in that order.

Flags are `G.save.flags` keys. `@sageReveal` and `@ratchetStanding` are lines
chosen at runtime by `sageRevealLines` / `ratchetStandingKey`
(`js/story-opening.js`) from the flags at that moment.

| # | Beat | Room | Required flags | Sets | Speaker | What they know | Who points you there | Lines |
|---|---|---|---|---|---|---|---|---|
| 1 | wake | W1 | — | `woke` | none (tutorial chip) | Nothing. She wakes alone in a service cradle; sleep is why she missed the broadcast. | Tutorial chip: Move — walk right toward the light (tut_move) | — |
| 2 | gates | W2 | `woke` | — | none (tutorial chip) | The city is standing and silent. | Tutorial chip at the road's end: the gates — stand beneath them and press UP | — |
| 3 | ratchet_note | A0B | `woke` | — | Ratchet (his letter) | Mother's song is infected; his marble slowed the virus; he removed his own battery; it is in the drawer. | Tutorial chips past the gates: Ratchet's booth — the lit door ahead (op_booth); inside, Read the letter (op_note) | `op_letter1`, `op_letter2`, `op_letter3` |
| 4 | ratchet_wake | A0B | `woke` | `on_A0B\|ratchet`, `ratchetRepaired`, `ratchetSpareGiven` | Ratchet | Mother's song was infected; his marble slowed it and could not stop it; he pulled his own battery; she was asleep in a recharge cradle, not immune; a big raw marble deposit lies under the meadow and he can forge a white sword that cuts the virus out; the spare cell is for Old Servo; the pod saves and recharges; the way down is the loose floor at the hub's west end (said when she asks again). | His letter: the battery is in the drawer beside this chair (op_letter3); tutorial chips: Open the drawer, Restore his battery (op_drawer, op_repair) | `op_r1`, `op_r2`, `op_r3`, `op_r4`, `op_r5`, `op_spared`, `op_r_pod`, `q_where_ratchet_forge` |
| 5 | volt_pack | A0B | `on_A0B\|ratchet` (+ `ratchetAwake`) | `heal` | Ratchet | The ring of charge cannot be spent yet; the Volt Pack wires healing and the Volt Burst, permanently; the burst is what cracks raw marble; it costs 12 scrap, which he pays her for the repair; scrap is what broken machines leave behind. | After the pod: tutorial chip The Volt Pack — press E at Ratchet (op_pack); the counter opens on 'Volt Pack · permanent', marked BUY THIS FIRST | `op_p1`, `op_p2`, `op_p3`, `op_p4`, `op_scrapd`, `i_packd` |
| 6 | servo | A1 | `ratchetSpareGiven` (+ `spareCell`) | `on_A1\|servo` | Old Servo | He is Old Servo, keeper of the winding house; Ratchet's marble is under them, through the hub's loose floor; his gantry coil shook loose in the gantries above (60 scrap and 10 IQ to bring it back). | Ratchet: 'this spare Power Cell is not for you. It's for Old Servo, out in the meadow' (op_r5); the card Spare Power Cell (op_spared); over him: 'Switched off · needs a Power Cell' | `op_sv1`, `op_sv2`, `op_sv3` |
| 7 | meeting | A2 | — | `nfMeet` | NULLFANG (never speaks) | — | The road itself: the hub is the only way east, and the guardian drops onto its crest unasked | — |
| 8 | dent_before_forge | A0B *(optional)* | `nfMeet`, `on_A0B\|ratchet` (+ `ratchetSays`) | — | Ratchet | The lion threw her; claws will not answer it; the marble comes first. | Returning to the workshop after the corridor | `@ratchetStanding` → `sl_ratchet_dent` |
| 9 | way_down | A5 | — | — | the terminal under the hub | A sub-hatch was sealed after an anomalous signal. | Ratchet: the loose floor at the hub's west end, strike straight down (q_where_ratchet_forge); the break_down hint over the loose rock | `q_where_ratchet_forge` |
| 10 | beacon | CV2 | — | `beacon` | the Deaf System's log | The deaf survived the song underground and quarried this seam. | The sound through the rock since the meadow, and the rubble that answers a strike | — |
| 10b | gravehorn | CV3 | — | `ghMet`, `bossHorn` | GRAVEHORN, First Soldier of the Eye | He is the Eye's own heavy trooper, posted on the raw marble: it stays buried. Beaten, he backs into the rock — it is not over, and the Eye sees her. | The quarry road itself: the chalk arrows end in his cavern and he steps out of the dark at her; once he has spoken, the objective names him (op_o_gravehorn) | `grv_intro`, `grv_phase2`, `grv_down`, `op_o_gravehorn` |
| 11 | quarry | CV3 | `heal`, `bossHorn` (+ `burst`) | `pl_cshard` | none (pl_hint) | Claws glance off raw marble; the charged burst frees it. | Ratchet: raw marble in the caves beneath the meadow (q_ask_ratchet_forge); pl_hint at the stone | `pl_hint` |
| 12 | forge | A0B | `pl_cshard`, `on_A0B\|ratchet` (+ `forgeReady`) | `crystal`, `ratchetCamp` | Ratchet | He shapes the marble into the PURIFIER, then moves his tools to the camp by the lion's enclosure. He points her up the climb: CHIME comes first. | Ratchet's own errand: bring a piece back to my workshop (q_ask_ratchet_forge) | `q_thanks_ratchet_forge`, `sl_ratchet_moving`, `i_crystald` |
| 13 | forged_line | A3 | `crystal`, `ratchetCamp` (+ `ratchetSays`) | — | Ratchet (at the camp) | CHIME keeps rewriting the command; silence the bell, then find its agent TALLYMAN below the quarry. | Ratchet himself, at the forge: 'Find me there' (sl_ratchet_moving) | `@ratchetStanding` → `sl_ratchet_forged` |
| 14 | chime | A9 | `crystal` | `bossChime` | CHIME (no words) | The Eye's instrument with nobody in it; while it rings, NULLFANG's binding is rewritten and the agent's ring stays dark. Its last note names TALLYMAN, below the quarry. | Ratchet: 'Now go silence CHIME, the bell above' (`sl_ratchet_forged`); `op_o_chime`; `gh_chime`; the climb opens with the forged blade (`gate_chime_ward`) | `chime_keeper` |
| 14b | bell_line | A3 *(optional)* | `bossChime`, `ratchetCamp` (+ `ratchetSays`) | — | Ratchet (at the camp) | The bell is quiet; its agent waits below the quarry. | The camp is on the road down from the climb to the quarry | `@ratchetStanding` → `sl_ratchet_bell` |
| 15 | first_sage | GA1D | `crystal`, `bossChime` | `sageTame_GA1D`, `chimeRevealed` | TALLYMAN, the Eye's agent | Its calling betrayed hidden survivors; NULLFANG still resists; the bell that wrote the order back into him is already silent — go to his enclosure. | CHIME's last note (`chime_keeper`); Ratchet (`sl_ratchet_bell`); `gh_sage`; its ring is dark while the bell rings (`ring_bell_seal`) | `@sageReveal` |
| 16 | sage_line | A3 *(optional)* | `sageTame_GA1D`, `ratchetCamp` (+ `ratchetSays`) | — | Ratchet (at the camp) | Word that TALLYMAN stood up clean. | The camp is on the road back from the quarry to the lair | `@ratchetStanding` → `sl_ratchet_sage` |
| 18 | break | A2 / A3 *(optional)* | `crystal`, `nfMeet` (+ `breakWindow`) | `nfBreak` | NULLFANG (never speaks) | He resists; the bell writes the order back. | On the road from the forge: the climb rises out of the hub's west end, where he comes out; the camp's east end for a player who walks on | `nf_break1`, `nf_break2` |
| 19 | rematch_line | A3 | `sageTame_GA1D`, `bossChime`, `nfMeet`, `ratchetCamp` (+ `ratchetSays`) | — | Ratchet (at the camp) | The lion is winnable now: go and put a dent in it. | The camp is the last room before the lair | `@ratchetStanding` → `sl_ratchet_rematch` |
| 20 | nullfang | A4 | `crystal`, `sageTame_GA1D`, `bossChime`, `nfMeet` | `bossGlitch` | NULLFANG (never speaks) | — | The Meadow Sage: 'return to his enclosure' (sg_rev4 / sg_rev_go); Ratchet at the camp (sl_ratchet_rematch) | `b_glitch`, `pure_beast` |
| 20b | alpha | A10 *(optional)* | `crystal`, `bossGlitch` | `alpha`, `bossAlpha` | THE ALPHA (no words) | After NULLFANG is purified, the pack follows its guardian; the white blade purifies it. | Ratchet's post-NULLFANG optional errand at the forge (q_ask_alpha_pack); the den's marked entrance in the hub (alpha_den) | — |
| 21 | conduits_line | A3 | `bossGlitch`, `ratchetCamp` (+ `ratchetSays`) | — | Ratchet (at the camp) | The lion's door in his arena is grown over until he is purified and roars it open; beyond it the frontier road leads to the Data Conduits. | `conduits_open`, said when NULLFANG is purified | `@ratchetStanding`, `conduits_open` → `sl_ratchet_conduits` |
| 22 | conduits | B1 | `bossGlitch`, `crystal` | — | none | The second kingdom. | Ratchet: 'His door leads to the Conduits' (sl_ratchet_conduits); conduits_open; k2_door_vines whenever the grown-over door refuses; the end-of-kingdom card (k1_end1/k1_end2) at the frontier road's east edge | `k2_door_vines`, `k1_end1`, `k1_end2` |
| 23 | mono | B3B | `bossGlitch` | `on_B3B\|mono` | Mono | The order comes up from beneath the Archives in Mother's voice — her voice, not her command. | The Oracle's parlour door, the only door on the conduit corridor (B3) | `d_mono` |
| 23b | carrier | B8 | `bossGlitch` | `bossCarrier`, `relic sigil1` | CARRIER (no words) | It never finished its route; it carried the first of the vault's three seals. | The goal line from the first conduit room on: 'Climb to the CARRIER's nest' (pg_goal_carrier); the arrow up the relay climb (B2 → B7 → B8) | — |
| 23c | rivet | GB1 | `bossCarrier` | `smithAsked` | Rivet (the pipe-smith) | The cistern below holds something her thin plate will not survive; the swamp's crocodile sheds a hide he can forge into a shell. | The CARRIER's fall frees the hatch in the relay gallery's floor (B6 → GB1, she drops into the sewer); the goal line (pg_goal_sewer) | sw_smith_1, sw_smith_2, sw_smith_3 |
| 23d | ferry | SW1 | `bossGlitch` | `ferryPaid` | Bilge | He poles the only raft across the Mire, for a high fare in scrap or for the pole he lost in the spillway under his dock. | The goal line after the CARRIER: 'Cross the swamp: find Bilge' (pg_goal_ferry); the drain culvert in B2 | `k2_bilge_1`, `k2_bilge_2`, `k2_ferry_ask` |
| 23e | mirejaw | SW3 | `bossGlitch`, `ferryPaid` | `bossMirejaw`, `relic sigil2` | MIREJAW (no words) | The swamp's crocodile swallowed the vault's second seal. | Bilge: 'Whatever you are after, it lives on the far bank' (k2_bilge_2); the goal line (pg_goal_mire); the reedbank's rotten boardwalk (SW2 → SW3) | `mini_mirejaw` |
| 23f | shell | GB1 | `bossMirejaw`, `smithAsked` | `shellMade` | Rivet (the pipe-smith) | MIREJAW's shed skin makes a shell: it slows her and turns what comes from behind. | MIREJAW's skin card (sw_skind); the goal line (pg_goal_smith) | sw_smith_craft, sw_smith_after |
| 23g | undertow | GB1D | `bossCarrier`, `shellMade` | `sageTame_GB1D`, `relic sigil3` | UNDERTOW (the second kingdom's agent) | He drowned the data canals inside his own head; purified, he gives back the vault's last seal. | Rivet opens the sewer tunnel once the shell is made (GB1 → GB1T → GB1D); the goal line (pg_goal_undertow) | — |
| 24 | vault | B5 | `bossCarrier`, `bossMirejaw`, `sageTame_GB1D` (+ `vault`) | `vaultOpen` | none (the sealed vault) | Three seals turn the vault; its side passage and the climb to the Cache open with it. | The goal line once three seals are carried: 'Open the old vault' (pg_goal_vault); vault_locked counts what is missing | `vault_open`, `gate_vault_side` |
| 25 | kerf | V1B | `vaultOpen` | — | Kerf | Her harvesters' marble is the stone Ratchet wears; she shaped the second edge; the Prowler keeps it, clean. | The vault opens onto her antechamber | `d_kerf` |
| 26 | prowler | X1 | `bossGlitch`, `vaultOpen`, `crystal` | `bossPrism`, `crystal2` | the Prism Prowler (no words) — the Conduits' SAGE | It was never infected; it guards the seam's second blade, and purified it gives it back. | Kerf (d_kerf); the goal line (pg_goal_prowler); the vault opens the climb from B5 (gate_cache_seal) | `pure_prism` |
| 27 | furnace | C3 | `bossGlitch`, `bossPrism` | `bossAtlas` | FURNACE CHOIR (no words) | — | The goal line (pg_goal_furnace); the Conduits' floor drops into the Foundry tower (B3 → C1); the hall opens to two blades (gate_furnace_swords) | `b_atlas` |
| 28 | connector | C4 | `bossAtlas` | `connector` | none (the connector) | The two blades join, and the joined blade can be thrown. | The goal line (pg_goal_connector) | — |
| 29 | talonhost | B4 | `bossGlitch`, `sageTame_GB1D`, `connector` (+ `talonHome`) | `bossBrood` | TALONHOST (no words) | — | The goal line once the blade can be thrown: 'Throw at TALONHOST' (pg_goal_brood); the hall stood empty until then | `b_brood` |
| 31 | archives_sage | D1B | `bossGlitch`, `bossBrood` | — | The Nine-Lives Sage | GLACIERE sleeps beyond the ice and guards the Kernel Key. | The Foundry's floor opens onto the Archives once TALONHOST is purified (C2 → D1, gate_archives_talon); the carrel is the only warm door | `d_sage` |
| 32 | glaciere | D3 | `bossGlitch`, `bossBrood` | `bossZero` | GLACIERE (no words) | — | The Nine-Lives Sage: 'Beyond the ice sleeps GLACIERE' (d_sage) | `b_zero` |
| 33 | hum_ring | F1 | `bossZero` | — | none (the ring) | GLACIERE's floor stays shut while the hive's sage is unpurified; the far ring in her grotto wakes once she is purified and leads into the Hum, the hive kingdom. | GLACIERE's floor says so when she stands on it (hum_nest_shut); her grotto's far ring wakes in front of her (D3 -> GD1 -> F1) | `hum_nest_shut` |
| 34 | waxward | F3 | `bossZero` | `bossWaxward`, `humSeal1` | WAXWARD (no words) | The hive's guard bee; beaten, it gives the first hive seal and says the smoke-keeper holds the hive's door. | The road itself: the overhang road and the comb gallery (F1 -> F2) lead only to its hall | — |
| 35 | widowloom | F5 | `bossWaxward` | `bossWidowloom`, `humSeal2` | WIDOWLOOM (no words) | The black widow; her threads are strung across the way to her hall. Beaten, she gives the second hive seal. | The cave mouth (F4) and the spider cave (FS1 -> FS2 -> FS3) lead only to her hall; the threads across the way are hers | — |
| 36 | smoker | GF1D | `humSeal1`, `humSeal2` | `sageTame_GF1D`, `carrierNote` | SMOKER (the Hum's agent) | He keeps the hive dull with smoke; purified, he gives back the carrier note and the smoke leaves the way to the sage. | The ring in WIDOWLOOM's hall stays dark until both seals (hum_seals_shut), then wakes and leads into his network (F5 -> GF1 -> GF1T -> GF1D) | `hum_seals_shut` |
| 37 | venomspire | F7 | `sageTame_GF1D` | `bossVenomspire`, `stinger` | VENOMSPIRE (no words) | The Hum's sage, a scorpion; purified, it leaves the stinger the venom is made from. | The smoke on the far side of the widow's hall holds until SMOKER is purified (hum_smoke_door; F5 -> F7) | `hum_smoke_door` |
| 38 | mother | E3 | `bossZero`, `bossVenomspire` | `bossMother` | MOTHER-V (her song) | She is the hijacked singer; the command burns out and she lives; the Eye that stole her voice remains, exposed. | Mono: the order comes up beneath the Archives in Mother's voice (d_mono); GLACIERE's floor gives way to the Nest once the Hum's sage is purified too (D3 → E1) | `b_mother`, `pure_mother`, `win2`, `win2b` |

## Names and when they are met

A line may name these only once one of the listed flags is set, or when the
line itself is the introduction (the beat's `introduces`).

| Name | Met once any of |
|---|---|
| Mother | always (the prologue / the waking floor) |
| Ratchet | always (the prologue / the waking floor) |
| Servo | `ratchetSpareGiven`, `on_A1\|servo` |
| NULLFANG | `nfMeet`, `chimeRevealed` |
| CHIME | `crystal`, `chimeRevealed`, `bossChime` |
| TALLYMAN | `bossChime`, `sageTame_GA1D` |
| GRAVEHORN | `ghMet` (he names himself in CV3) |
| the Sage | `crystal`, `sageTame_GA1D` |
| the Data Conduits | `bossGlitch` |
| the Eye | `bossLens`, `ghMet` (GRAVEHORN names whom he serves) |
| Mono | `on_B3B\|mono` |
| Kerf | `vaultOpen` |
| the Prowler | `bossPrism` |
| GLACIERE | `bossZero` |
| TALONHOST | `bossBrood` |

## Gates that enforce the order

| Where | Gate | Refusal line |
|---|---|---|
| A4 door → A14 → B1 (the only way out of the Meadows, owner 2026-11-25) | NULLFANG's door: grown over with metal vines (`bossGlitch` unlocks it; his roar tears them off, `rw_A4>A14` keeps it open); A14's two pits need the dash; at A14's east edge the end-of-kingdom card, once (`k1End`); robot story only — NOSTOS keeps A3 ↑ B1 | `k2_door_vines` |
| A3 → A4 (the lair) | blade → CHIME → the agent (owner, 2026-11-25) (`openingGateHint`); a song ward at the seam pushes her back, one sheet per missing milestone (js/progress.js) | `gh_marble` / `gh_sage` / `gh_chime` |
| GA1 depth door → A4 | `bossGlitch` (the door is not built before; owner, 2026-10-09) | — |
| A8 ↑ A9 (the bell) | `crystal`, robot story only; ward drawn over the hole until the blade is forged (owner, 2026-11-25: the bell before the agent) | `gate_chime_ward` |
| CV3 → GA1T (the agent's ring) | `bossChime`: the ring is dark while the bell rings | `ring_bell_seal` |
| a saved bench in A4 / A9 / A11 | the same milestones (`progressBenchGuard`): Continue and respawn wake at the camp bench | — |
| GA1T → GA1D (the first sage) | forged blade | `sage_need_forge` |
| A2 depth door → A10 (the Alpha) | forged blade | `story_need_blade` |
| B5 → V1 (the vault's side) | `vaultOpen` (three sigils) | `gate_vault_side` |
| B6 hatch → GB1 (the sewer, the way to UNDERTOW) | `bossCarrier`; the hatch is rusted shut until then (owner, 2026-11-24: a sewer entered like Super Mario), and is withdrawn once `bossBrood` opens the hall's own ring | `sw_hatch_rusted` |
| GB1 → GB1T (the sewer tunnel) | `shellMade` (Rivet will not let her in without the shell) | `sw_smith_wait` |
| B3 → B4 (TALONHOST's hall) | `sageTame_GB1D` (or `bossBrood`), robot story only; once walked it stays open | `gate_brood_ward` |
| D3 ↓ E1 | `bossZero` | — |
| any guardian or the Alpha at zero health | forged blade (`brNeedsBlade`, js/braid.js) | `sg_hint` |

