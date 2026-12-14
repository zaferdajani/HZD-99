# Remote publication readback — 2026-12-14

## Result

The review-only branch `codex/studio-review-2026-12-14` was published without merging or deploying production.

- Verified content commit: `55fe40721202ab9dded8a1315a78f872118f0304`
- Remote tree: `aef8d2b20cbf519aa409a7a991ce4d3fe87b1eb0`
- Reviewed local tree: `aef8d2b20cbf519aa409a7a991ce4d3fe87b1eb0`
- Main ancestry: pass (`origin/main` is an ancestor of the remote review head)
- Whole-tree equality: pass
- Changed-file truncation-marker scan: 25/25 pass

An earlier transfer attempt produced incomplete large blobs. It was detected by whole-tree comparison and repaired in the
next branch commit before this review was accepted. The commit above is the first verified complete remote tree.

## Changed-file evidence

| Path | Git blob | Bytes | SHA-256 | Marker scan |
|---|---:|---:|---:|---:|
| `docs/studio/runs/2026-12-14/CLAUDE_PROMPT.md` | `62af773f4b992d64ccb967453d2439e843fdc9e1` | 7,053 | `3fcd3d53324825e9c7fe1fff0475ec14d406d2e540381ef55cbdc79f8a20a64a` | pass |
| `docs/studio/runs/2026-12-14/REPORT.md` | `34570f1108e06f6ed32cf4c5fd5dd5c96cf9a8c5` | 15,179 | `c577016acf9855ba967cbf40c6f740d9f47af69b68479d2194969a3c13b500fa` | pass |
| `docs/studio/runs/2026-12-14/automated-complete/AUTOMATED.md` | `0c96059a2ffc3f29fd2312ea71d88e5a0e1c3e9d` | 15,016 | `050bcaef11453e641e1eff31d6895609ff86ff98ff375803c1de28af73ae1a76` | pass |
| `docs/studio/runs/2026-12-14/automated-complete/b4-wall-migration-contract.log` | `b5b9d30c8ce9949fb04117e37f8908b680942c71` | 314 | `a8c9b844d9affe4a76769072ee73ef99fdcf6498fc11ac13484579dc0b2aafaf` | pass |
| `docs/studio/runs/2026-12-14/automated-complete/build.log` | `d0342011dcca58a22d553b9c30076f194b9ead0f` | 150 | `9d574962604e34cb6cf639738381abf3ca71f4aee877123c89759825238d272d` | pass |
| `docs/studio/runs/2026-12-14/automated-complete/campaign-ch1.log` | `f55c023954ff2379286bc7ac1834e7c2cd5e8ea3` | 4,786 | `19ec70b77148099dc1682e9bc58c7042ecb9e2ca15a13ea6553b930348730c94` | pass |
| `docs/studio/runs/2026-12-14/automated-complete/pack.log` | `c2944b36b61bba71d99245d1f7a8eafb958875d7` | 61 | `321cd8b7e3d0e521cdd2bf8d6cb18b1e04bf50cc6eee51619e231b0a51f855af` | pass |
| `docs/studio/runs/2026-12-14/automated-complete/results.json` | `8f6c156896dd2e58d273607a8188f9f913ad64fe` | 98,431 | `fe340f2024b6849dfc253d998bb8dbcbed7f4e3a12c05445d5e4275064f6890a` | pass |
| `docs/studio/runs/2026-12-14/automated-complete/talon-eye-contract.log` | `58aee83fbd94bd6b77c698d5ca1ac09676e7297f` | 2,251 | `66d4ce0ba6b1cd1c3e9798be133b98d314b26a2b0f9e2705ab6e97dc322e6df4` | pass |
| `docs/studio/runs/2026-12-14/static-final/AUTOMATED.md` | `16a56478c9b21e6d55d415d035f72d8b8eea7deb` | 2,692 | `86529e9e6f5a7ef23beed0949e4d23c326f2aee4e75fbf3c13797a9d98ce5b28` | pass |
| `docs/studio/runs/2026-12-14/static-final/b4-wall-migration-contract.log` | `b5b9d30c8ce9949fb04117e37f8908b680942c71` | 314 | `a8c9b844d9affe4a76769072ee73ef99fdcf6498fc11ac13484579dc0b2aafaf` | pass |
| `docs/studio/runs/2026-12-14/static-final/hero-alpha.log` | `49b4aa0bd8f65a969a1d8a409fdcb8cd8b8d115b` | 738 | `2539e30535135feec2ab9e6e59cefcaf50e845680a093d35cc22a1a51b2ccb62` | pass |
| `docs/studio/runs/2026-12-14/static-final/hero-delivery.log` | `81945621fc298cbbc3db84ccfe5d79c2163976cb` | 769 | `eb81a214b951bb657e453194f0bb5568f10592a290be42e676f8b57ab6677f78` | pass |
| `docs/studio/runs/2026-12-14/static-final/hero-frame-alpha.log` | `fa9d5a48a2f6c3fa68febc2d3c17572849b8861f` | 776 | `728a4ba80feb7f343ffb1bb1e1642b7bb6afe23f266dd6c3d7eb8fc25624a733` | pass |
| `docs/studio/runs/2026-12-14/static-final/results.json` | `61e8ae7bed0dfc1efa069821ca52ea6faa71638d` | 13,488 | `571287eef0f9abfa1389acf5c044b8267dca7b6dcb6ebd338eec6f8d84ce9552` | pass |
| `docs/studio/runs/2026-12-14/static-final/talon-eye-contract.log` | `9605c91b2db13348ada7b46dcb3b0b4d04e420a8` | 275 | `962cf6e7d3ff411ef357aa321c204d2b5c48a6053998878b006cde28f9b72986` | pass |
| `forge-odyssey.html` | `4123d18a54ed46652627b3a2b5a4f8b3d0a89140` | 4,038,465 | `a8e9a37c1697df2d49d70ae8e9f0b05a6c7ad64854738482c4ef0d1d06f9b0f4` | pass |
| `forge.html` | `e3aa38cef18f7e28034c7021d8a3e6e5540b16d1` | 5,323,780 | `793f3a5c47d021d8f817b3b565283dc2390245be03f979747be16bb84648370f` | pass |
| `index.html` | `a5451c3be930bce589a4321ac7afe11d4df6fb17` | 5,304,055 | `c74af42c751c60882492d1e596f954e214de4dcbb1816fa2a2864ea96a8337d1` | pass |
| `js/game.js` | `43c934406de896f92989c23a55f82bfc2316b119` | 1,179,633 | `9effa22f43cf492ced307580741b7999f2ff3347ba2fd347e3900092c2131683` | pass |
| `js/story-opening.js` | `37464b8802c8417e894e4ee303494e195b124879` | 16,240 | `3359db07e09c5016e057efb0602175d9ae2a5e7d4125c8fab3b20bd29fdbe009` | pass |
| `odyssey.html` | `2ff843795ebbf9fbc92ae9ed05a70a50de2f8fd3` | 4,018,820 | `c316f7dad084230e7c1d95e281dd5a1cfef910afb4a4c180b251e105f1ddb8f6` | pass |
| `tests/b4-wall-migration-contract.cjs` | `4218821f5819f008881cf8710db7ccdfa4986dcb` | 2,257 | `ae9edac5c26b03ee529ae3c8a466368fe2fb261b94d7922bfb27daabf16b174a` | pass |
| `tests/run.cjs` | `57757f3c76f2630deda6acc37af95ed4ee401d51` | 75,897 | `5d74bd330068974c2fdff4f6eb78f72adbaa97c3d17f98850b8f415f66226c6e` | pass |
| `tests/talon-eye-contract.cjs` | `142e46c34830e150dffaecf0a7136bbaae97cdfe` | 3,292 | `bafb9e548d3331bc3934f7dd124793426b7db0c23208759793df464eb18c4d92` | pass |
