# Everything still to draw, for ChatGPT

In this order. 539 pictures in all. Written by `tools/chatgpt-web.cjs` from the blocks in `docs/logbook/web/`, less what is already archived.

| file | what | blocks | pictures |
|---|---|---|---|
| `01_opening.md` | the opening: her moves without the sword, the Cradle, and the pictures to draw again | 32 | 39 |
| `02_shared_and_boss_effects.md` | the shared effects and each unit's own effect | 105 | 105 |
| `03_missing_effects.md` | the effects no library covers, and the Underleaf's moves | 40 | 40 |
| `04_beasts.md` | the dragon and ice beasts still missing, the rider, and the last boss sheets | 74 | 78 |
| `05_elemental_library.md` | the elemental effect library | 41 | 41 |
| `06_terrain_kit.md` | every kingdom's roof edge, wall edge and second textures | 42 | 84 |
| `07_enemy_and_npc_sheets.md` | the enemies' move sheets and the NPCs | 152 | 152 |

**Every hero picture is drawn bare: no sword, nothing on her back, no jets.** Save each picture under the name its block gives, put them in one folder, and hand the folder back (upload it, or a Google Drive folder).

Taking them in: `node tools/chatgpt-take.cjs <folder>` archives each picture as its block's next take, by its file name. `tests/prompt-paste.cjs` holds these files: every attachment is a picture in the repo or one saved from an earlier block, every prompt is plain text and whole.
