# CLAWBYTE worn gear: side-view movement proof
This is a visual development sample. It uses the game's existing hero raster pixels (pinned Git object hashes below) and puts the generated gear on top with manually placed per-cell anchors. It does not modify or launch the game.

| Sequence | Native frame count | Git blob |
|---|---:|---|
| `assets/characters/hero/gait/run.webp` | 16 | `397c94c5f2b4cf82d82ceddb6830aa1a0bae4d4e` |
| `assets/characters/hero/trans_takeoff.webp` | 4 | `65fa095d32d01e223bf8e7d2fa9a63d573d1ef95` |
| `assets/characters/hero/trans_air.webp` | 8 | `580c52ce57eba6fbac04c3fa93d07bce2213b016` |
| `assets/characters/hero/trans_land.webp` | 4 | `42a636c83cb034a40448034d2e24d771a6d17aef` |
| `assets/characters/hero/trans_dash.webp` | 6 | `7e696adf58d6ac71451c10eb075259ab59123dd0` |

The MP4 compares the original cells on the left with the gear mock-up on the right. It demonstrates two mirrored facings on the side gameplay camera, a complete run strip, takeoff/air/landing, and dash acceleration/recovery. The hero's head, cape, gait and authored frames are original, not generated. The video has review timing rather than runtime timing. Dash thrust FX are intentionally omitted. Each foot moves independently; the far boot is behind the hero (may be largely occluded). Both boots here reuse a temporary crop from the previous pair artwork. The hide material is sampled against a manual clipped torso area. The front/rear angle sheets are separate assets, not displayed here; combat, wall and special states are not validated here.

`motion_anchors.json` is a 38-frame prototype data source. x/y are in a 160 px review cell; multiply by 2 for the native 320 px cell. `render_motion.py` shows the compositing, requires Pillow, NumPy, FFmpeg, the five source files under `source/`, and `../original/` with the earlier gear PNGs. Do not directly install these preview anchor values as production: confirm anchors, interpolation, depth order and hide masks against the actual renderer and source sprite pose in all animation states. No production files were edited or deployed.
