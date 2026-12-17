# December 17 remote read-back

## Result

**PASS for the published content tree.** The remote review commit was fetched
through `origin` and its tree equals the locally committed content tree exactly.

| Item | Value |
|---|---|
| Production `main` | `65d38310d53dab0c387f5a7648b7454fd722008e` |
| Parent review | `650f6950bc422f09311b4b1289bae61c5694da54` |
| Remote content commit | `bf74c929066c147426feeda63e9723ef17854f77` |
| Remote/local content tree | `58117cee507f72ec126c6c44fb4be0eb28daf2a0` |
| Parent→content paths | 442 |
| Bytes read back | 5,177,004 |
| Prefix truncation markers | 0 |
| Tree comparison | exact |

The final branch head is a documentation-only successor containing this ledger.
Its SHA is intentionally not embedded inside itself; the fetched branch ref is
the authority. Its parent must be the content commit above.

## Largest changed-file proof

| Path | Remote blob | Bytes | SHA-256 |
|---|---|---:|---|
| `tests/campaign-ch1.cjs` | `ec6e7fb6086742ccdcf299b2bf7901d705bdb161` | 122,181 | `d7e02de9c1d2d245d1049955dadba30cc6a93cd70d227e170c776a705e3ce1a1` |
| `docs/studio/runs/2026-12-17/automated/results.json` | `984324dc76dbcc73e71fd3040cfdceaf6afe669f` | 98,708 | `45c08c7587805a84bfa8514120a548fc6ac058827571bce422892edcb732818f` |
| `docs/MANHUA.md` | `dc0b07e8dd0e74d923841424fa65b6b94632b312` | 61,604 | `ca8dca815294a0b8b5e01d7aa4a83974ee283c920730aa31cf3abf7bc09bdc54` |
| `docs/STORY_SCRIPT.md` | `0752841e0b0a6599d0048b2b9ba5213284630799` | 56,296 | `1bf3752b4d31a0b6c52e46b107a80c1f0054410e5881304445713cc3f8ae988c` |
| `docs/STORY_CANON.md` | `9c0f80ca7653b7517ad8226184009aa307cf18b9` | 19,767 | `24be3189d7867f5c5ba9080814a5c205f85225689922b08a393821dbcb9d01e1` |

## Method and scope

1. Created `codex/studio-review-2026-12-17` from the exact verified December 16
   head.
2. Uploaded all 442 changed report, authority, contract, readback, and evidence
   files
   while preserving the parent tree.
3. Created remote content commit
   `bf74c929066c147426feeda63e9723ef17854f77` and fetched it through `origin`.
4. Compared the fetched tree with the local content tree; both are
   `58117cee507f72ec126c6c44fb4be0eb28daf2a0`.
5. Normalized two trailing spaces in generated `platform.log`, republished,
   fetched, and rechecked before closing the ledger.
6. Recorded status, mode, Git blob OID, bytes, SHA-256, and prefix marker result
   for every parent-to-content changed path in `remote-readback.tsv`.

This certifies transfer integrity only. It does not convert browser-blocked,
continuous-gameplay, device, audio, haptic, RTL, or assistive-technology checks
into passes.
