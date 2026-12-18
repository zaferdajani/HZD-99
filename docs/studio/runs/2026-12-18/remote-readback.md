# Remote readback — 2026-12-18

- Repository: `zaferdajani/HZD-99`
- Branch: `codex/studio-review-2026-12-18`
- Remote head: `0d37a76821a7e2ae61df111c09757b6f70c12b93`
- Parent: `0b175aa645c26a3b6100fc6fb03874869f51cc59`
- Remote tree: `cfcfdd776833a9090133421e01061c6b4aed40df`
- Local content tree: `cfcfdd776833a9090133421e01061c6b4aed40df`
- Parent-to-head paths: 441
- Parent-to-head bytes: 4,981,668
- Prefix-truncation markers: 0

The published branch was fetched back from GitHub after the connector ref update.
Its complete tree is byte-for-byte identical to the local review content tree.
Every cumulative parent-to-head path was resolved from the fetched remote tree,
then recorded with Git blob OID, byte count, SHA-256, and a prefix-marker scan in
`remote-readback.tsv`.

## Publication boundary

The review branch alone was updated. Production, Odyssey, and the integration
branch were not merged, rebased, reset, or deployed.

## Verification commands

- `git fetch origin codex/studio-review-2026-12-18`
- `git rev-parse HEAD^{tree}`
- `git rev-parse FETCH_HEAD^{tree}`
- `git diff --exit-code HEAD^{tree} FETCH_HEAD^{tree}`
- cumulative path/blob/byte/SHA-256 ledger from `0b175aa...` to fetched head

Result: **PASS** — exact tree match, 441 ledger rows, 0 warning-prefix markers.
