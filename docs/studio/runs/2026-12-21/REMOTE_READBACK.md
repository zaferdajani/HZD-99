# Remote readback — 2026-12-21

The review content was published only to
`codex/studio-review-2026-12-21`.

| Item | Value |
|---|---|
| Parent | `1810f669b94c1625964f3c803b1fad6e04348fc8` |
| Remote content commit | `2f13a55e7000b9b82edffb0a56d4bca97a2de0bb` |
| Local content commit | `7a2761a6267a2de81699ad489fbc2d8750e92a92` |
| Exact shared content tree | `ba04463244058331d989cd9b5908bd4853c2f860` |
| Changed content paths | 10 |
| Changed content bytes | 319,697 |
| Production merge/deploy | no / no |

Every content blob was uploaded from the local file in base64 form. GitHub's
returned tree is byte-identical to the local content tree. The branch was then
fetched through the read-only remote and `git diff` between local and remote
trees was empty. `remote-readback.tsv` records the byte count, SHA-256 and Git
blob ID for every parent-to-content changed path.

This closure document and the TSV are added in a final documentation-only
commit. The final branch is fetched again and its tree compared exactly before
handoff.
