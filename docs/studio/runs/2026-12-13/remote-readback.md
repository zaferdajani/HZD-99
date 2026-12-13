# Remote publication readback — 2026-12-13

Freshly fetched branch: `codex/studio-review-2026-12-13`

Verified content commit: `c79aeda1cb016ce20ed122e099a67a6b4ccebd4e`

Method: for every published path, compare local `git hash-object`, local byte count and local SHA-256 with the freshly
fetched remote blob OID, `git cat-file -s` byte count and SHA-256 of `git show remote:path`. Full-file OID equality
proves both the beginning and late tail are exact; it cannot pass when warning text replaces omitted bytes.

| Result | Path | Bytes | Remote blob | SHA-256 |
|---|---|---:|---|---|
| PASS | `docs/handoff/REBUILD_PROMPT.md` | 39,543 | `801ba210e9fd05236c58b7e43291885fa8309126` | `d53a55f72597b9bf5c654f9faf815d0d880f4dc0f93728f9971af0e04a050724` |
| PASS | `docs/studio/PIPELINE.md` | 5,489 | `008384797a936c97cbf2da9cbe702495dafb26c8` | `19ed0ab710fca3924bbd1be1db9c4bff5f79485ddf4c31ce2781929a5f660c1e` |
| PASS | `docs/studio/roles.json` | 3,724 | `3f75c159b95a7b14cd52b6c80f523cbc4e2ad80f` | `6f43d4033988ae3a3fda6484efc76fc84e990440eb2069b865d62d09aad60d8f` |
| PASS | `docs/studio/roles/mission-director.md` | 843 | `15da47d7997a4b59dd1293ef15cea30e917c9a78` | `4b362cc7f77f14ccb0c6cb87f3c58655d7f5f5bc8ec937905772ad98551831d7` |
| PASS | `js/game.js` | 1,179,550 | `d3d0ca657acb942fb64660fbddf6efca1240fd7d` | `2831a814cc6a680fe5d79ad22c696b1c3938f21c38f3f0fe24b1d04806e6dae9` |
| PASS | `js/i18n.js` | 217,650 | `9d3b081c5ac4ce924ca1dc8415821550b0bcb091` | `bb565ea35a4f24ced18a5be314cee0e6178622e6eba387595c401907904450b2` |
| PASS | `js/talon.js` | 13,265 | `ed864af5eb64e143b44015b501b73fd6a6b09d7b` | `e7dcb90d02530100f5125ff7861c327d73e16a9967cd56632ad7de66c6dc3546` |
| PASS | `index.html` | 5,303,870 | `7fe80f18d4e6c16dc8caf7a0f69fc12c02ef9931` | `457e94f50cadc977bb6c81fbea8b5c9584eb149e109182140d7245fce445c758` |
| PASS | `forge.html` | 5,323,595 | `e6f68791a93212061daddf9e2c2b2b9e011afba1` | `65072d41583771d8c09242979adc1a2802ab93bd080c95b29d7d989890125ca4` |
| PASS | `odyssey.html` | 4,018,635 | `440c9956ba3277a3a0aedf0604589385bd6ea8b8` | `0f1785fbd97e36c89872e85ee3626ffdc6fc42d28ec908bd722f7daf1d6f90f5` |
| PASS | `forge-odyssey.html` | 4,038,280 | `301fd69644f946d01222ca460505c9b7d0b2ce9b` | `3d2a33b0f85ff5232689c695164561ec2a6d008a5ba75c0a98fb626eb3528794` |
| PASS | `tests/alpha-order-contract.cjs` | 1,803 | `9ace11cd8dd6310bb643a91c50da7209b8e35738` | `8c758cfa2284c3f72ce09f6944482cb01022b4f3111f25d73a6e9127939d3a3c` |
| PASS | `tests/review-artifact-integrity-contract.cjs` | 1,511 | `e7938ed3a66dccabc8ba0db4b97a0bb769dddc5e` | `ef763b3219dfe13b2922d420bfa3208a8342172f0dde858627e3ebda0a831ed6` |
| PASS | `tests/run.cjs` | 75,701 | `2941a1d502db1422e6433cfccf64d670fedcce89` | `7096946fc1bbe3f5ece42d53d36fbeb3589849480757f36519e38fb94309950b` |
| PASS | `tests/studio-authority-contract.cjs` | 2,350 | `640c80a0cfe9f03aaf5e07a13da3cd72b750ca1e` | `10152efb12de27f204d83464f12e91453944f9538a2c139a2c95941635459fdd` |
| PASS | `docs/studio/runs/2026-12-13/CLAUDE_PROMPT.md` | 7,094 | `6048972bc5e7e02379674d552c117635f8c49971` | `bb14ff1da91db36a6e66a78fb005487d4147fad8f13fe08ede2956c8fe1df784` |
| PASS | `docs/studio/runs/2026-12-13/REPORT.md` | 15,306 | `0f0bc1dbf120047770591468973af5136180b020` | `ca44362c1ce1f97322c4cfc6f93dddf406b0ed0e50312b222750a1fcadaf3e8e` |
| PASS | `automated-complete/AUTOMATED.md` | 14,945 | `41521575ecb1ae3708af0ac760cd8dfb2123b8ab` | `4a0e0bec48b14921ec7ccf8cc72f168fd6109c20d00613d1ad721c9e926e432e` |
| PASS | `automated-complete/results.json` | 98,145 | `06da03babbef953180dd72e285cf83758c99e706` | `ca418f0745a177b52af6af59c4d8b8fa6be8cc980545cba2208e113bb219a581` |
| PASS | `automated-complete/build.log` | 150 | `d0342011dcca58a22d553b9c30076f194b9ead0f` | `9d574962604e34cb6cf639738381abf3ca71f4aee877123c89759825238d272d` |
| PASS | `automated-complete/pack.log` | 61 | `c2944b36b61bba71d99245d1f7a8eafb958875d7` | `321cd8b7e3d0e521cdd2bf8d6cb18b1e04bf50cc6eee51619e231b0a51f855af` |
| PASS | `automated-complete/campaign-ch1.log` | 4,869 | `3c54e47802f0f1f74c1068611b73180ad240cca4` | `e958d30d865a0d23049ab99fd76d94df3a5ecdff000ea96080ee67f06325040d` |
| PASS | `automated-complete/review-artifact-integrity-contract.log` | 326 | `e3ab0b676279416fa5e813c454733d849990a242` | `033291a541358924654d16a3d22d11e08a6589508a3b19349997f3a3392ab3f9` |
| PASS | `automated-complete/alpha-order-contract.log` | 246 | `f72182bd06fb5349d630ceaba0fb61b30b25cb65` | `97f2bd1abc5d460e658ca99b3b46d20c5de352d37cdc1b2d3d530e0cd672fb05` |
| PASS | `static-final/AUTOMATED.md` | 2,621 | `04ce6ebb50644427d293d426935454d874958d9c` | `7a1f6ce81235f90d4eb1e22019f8e4552973343533345b5374a1887adbb626ce` |
| PASS | `static-final/results.json` | 13,223 | `72bb0b1fc9500b2443f273689aa946a75d11ed57` | `e26825657a618637b6b38caef2166e097bc48de36419343eefd275c0c83fdc5c` |
| PASS | `static-final/alpha-order-contract.log` | 246 | `f72182bd06fb5349d630ceaba0fb61b30b25cb65` | `97f2bd1abc5d460e658ca99b3b46d20c5de352d37cdc1b2d3d530e0cd672fb05` |
| PASS | `static-final/review-artifact-integrity-contract.log` | 326 | `e3ab0b676279416fa5e813c454733d849990a242` | `033291a541358924654d16a3d22d11e08a6589508a3b19349997f3a3392ab3f9` |

Result: **28/28 exact.** The report and this readback file are then published in a documentation-only child commit;
that final ref and both documentation blobs are fetched and verified again.
