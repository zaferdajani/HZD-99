# December 15 remote read-back

## Result

**PASS for the published content tree.** The review branch was created from the verified December 14 head, published
through GitHub's Git-object API, fetched through the repository remote, and compared with the local content commit.
The complete trees are identical.

| Item | Value |
|---|---|
| Production `main` | `65d38310d53dab0c387f5a7648b7454fd722008e` |
| Parent review | `4e742d653f92a19d7fb2cb03dc78b0794dc0882c` |
| Remote content commit | `8d4bf65b6d1d71d153ed5f6768dde8e89a135619` |
| Remote/local content tree | `a21b495100c370f303e0f0ab2593e1650cd83282` |
| Cumulative `main`→content paths | 113 |
| Cumulative bytes read back | 21,372,420 |
| Prefix truncation markers | 0 |
| Tree comparison | exact |

The final branch head is a documentation-only successor containing this read-back and the report update. Its exact SHA
is intentionally not embedded inside itself; the fetched branch ref is the authority. That final head must have the
content commit above as its parent, and its tree must match the locally committed final documentation tree.

## Large-file proof

| Path | Remote blob | Bytes | SHA-256 |
|---|---|---:|---|
| `js/game.js` | `43c934406de896f92989c23a55f82bfc2316b119` | 1,179,633 | `9effa22f43cf492ced307580741b7999f2ff3347ba2fd347e3900092c2131683` |
| `index.html` | `b9b6b03d7ce8d990d69a27c1be0b2cfc41cb7abb` | 5,304,036 | `6e31ff59de2fd716ccdc4247b7fac5083073f9c882682121b7b2448771f5b802` |
| `forge.html` | `39860b82f1d4e76d69af254ca06007443f27cbab` | 5,323,761 | `032371a427a64723c77efd8e343512377eaef135bdbe23093542a08c6b955566` |
| `odyssey.html` | `0df0e1b9bca5d587af64e9a4088fa8f8e8483b66` | 4,018,801 | `0ecf42443c689f774188fabbe2dbc1f92b40053d113a9c8b5b56f9a9e260def6` |
| `forge-odyssey.html` | `092da29fb96efb89f9108e422ae4dbc2c7856b09` | 4,038,446 | `1bf560c62e99bcbfdede45832153268d97a145a52966fc0b42d08e78ad536e6d` |

## Method and scope

1. Created `codex/studio-review-2026-12-15` from exact parent `4e742d653f92a19d7fb2cb03dc78b0794dc0882c`.
2. Uploaded every December 15 changed blob and built tree `a21b495100c370f303e0f0ab2593e1650cd83282`.
3. Confirmed that tree equals the local content commit tree byte-for-byte at Git-object level.
4. Created remote content commit `8d4bf65b6d1d71d153ed5f6768dde8e89a135619` and moved only the review branch.
5. Fetched the branch through `origin`; `git diff --exit-code` between the local and remote content trees returned clean.
6. Re-read all 113 cumulative `origin/main...remote-content` paths, recording status, mode, blob OID, bytes, SHA-256
   and an exact file-prefix truncation-marker scan in `remote-readback.tsv`.

The prefix scan deliberately does not reject old reports that quote the words `Warning: truncated output` while
documenting the corrupt December 12 branch. It rejects a file whose own payload begins with such a tool warning.

This ledger certifies transfer integrity only. It does not convert blocked browser, continuous gameplay, device,
audio, haptic, RTL or assistive-technology checks into passes.
