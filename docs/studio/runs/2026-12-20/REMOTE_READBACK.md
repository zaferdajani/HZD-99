# Remote readback — 2026-12-20

- Branch: `codex/studio-review-2026-12-20`
- Base: `d3d3493b561e13d125ab3b303e9c7c7a0a84475e`
- Content commit: `a62f0d72035a21c27645a97ca60fb8daf933d11e`
- Content tree: `b7a7bed83a7e2703d9a2bf6f764fe2ea0da1d500`
- Changed paths: 16
- Changed bytes: 20,559,292
- Blob upload: every returned Git blob SHA matched `git hash-object` locally
- Fetch-back: `origin/codex/studio-review-2026-12-20^{tree}` matched the local
  content tree exactly; `git diff --exit-code` returned zero
- Conflict/prefix-truncation check: clean; full `js/game.js` and all four
  generated HTML variants passed `review-artifact-integrity-contract.cjs`
- Production merge/deployment: none

The exact byte count and SHA-256 for every parent-to-content changed path are
stored in `remote-readback.tsv`. Raw audit logs are retained losslessly in
`automated-final/raw-logs.tar.gz`.

