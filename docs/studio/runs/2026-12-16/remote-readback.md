# December 16 remote read-back

## Result

**PASS for the published content tree after one repaired transfer.** The first
remote comparison rejected four shortened HTML blobs. Each was re-uploaded in
base64-aligned chunks, committed as a repair, fetched through `origin`, and
compared again. The repaired remote content tree equals the local content tree
exactly.

| Item | Value |
|---|---|
| Production `main` | `65d38310d53dab0c387f5a7648b7454fd722008e` |
| Parent review | `ee59200ae857366e9d3a8bac9bdaff0dd4d5141c` |
| Remote content commit | `60e05b24dce1500945a5d4f8441e3dc7d4be48ba` |
| Remote/local content tree | `476bbc9eceb855df3eeea993d570500134b29a96` |
| Cumulative `main`→content paths | 521 |
| Cumulative bytes read back | 26,316,333 |
| Prefix truncation markers | 0 |
| Tree comparison | exact |

The final branch head is a documentation-only successor containing this ledger
and the report update. Its SHA is intentionally not embedded inside itself; the
fetched branch ref is the authority. Its parent must be the content commit above
and its tree must equal the locally committed final documentation tree.

## Large-file proof

| Path | Remote blob | Bytes | SHA-256 |
|---|---|---:|---|
| `index.html` | `77b5dc0cba909684a1258c5dd6545acc1507221e` | 5,303,861 | `32a458bfa598cd0a723c122871e54f0d2f78fd4e0c9a080c1a89b238c6435daa` |
| `forge.html` | `b53f7326d95980a1eb56ce482b5c266b1fbf3079` | 5,323,586 | `8cb79e7767b564e535c455b61d42be2b9aeb8b7dc5e77dc3f82228bdf29f00b6` |
| `odyssey.html` | `b0308e8dc343236393799a8087dcdc920e7610fc` | 4,018,626 | `85098a9c20a903fbd95ad6fe663228165765b2c48820d45e307672ccac74350b` |
| `forge-odyssey.html` | `856de0a140c5c82c5bdae29afe52296a9c5d1e8b` | 4,038,271 | `8441554ce6ce72a02aa40122bada16a6c693286ef6cc6cc95d80c89e168994dd` |
| `automated/results.json` | `70b625638eea614114fecc30148b62e0c57ae054` | 98,894 | `3855c7e6be13aa5ba3ea4bac1f764e8f9e0a4fe595118489117c354d8882071f` |

## Method and scope

1. Created `codex/studio-review-2026-12-16` from the exact verified December 15 head.
2. Uploaded every changed source, build, test, report, and audit-evidence blob.
3. Rejected the first remote tree after `git diff` exposed shortened large HTML files.
4. Re-uploaded all four HTML files in 393,216-byte chunks (a multiple of three),
   verified their Git blob OIDs against local `git hash-object`, and created the
   repair commit.
5. Fetched remote content commit `60e05b24dce1500945a5d4f8441e3dc7d4be48ba`;
   its tree `476bbc9eceb855df3eeea993d570500134b29a96` equals the local content tree.
6. Re-read all 521 cumulative `origin/main...content` paths, recording status,
   mode, Git blob OID, bytes, SHA-256, and a file-prefix truncation-marker scan
   in `remote-readback.tsv`.

This ledger certifies transfer integrity only. It does not convert blocked
browser, continuous gameplay, device, audio, haptic, RTL, or assistive-
technology checks into passes.
