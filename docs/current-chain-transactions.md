# Current-chain transaction compatibility

The explicit `VITE_APP_DEVELOPMENT_CHAIN_API=true` switch enables both REST adaptation
and the current transaction path. `.env.development` selects lxgr/cardtestnet-14.
`.env.production` temporarily selects the same chain while the independent mainchain
restart is prepared. This is a frontend connection change, not a chain upgrade.

## Temporary production routing

Production uses REST `https://lxgr.xyz:1318`, RPC `https://lxgr.xyz:26658`, faucet
`https://lxgr.xyz:4501/claimTokens`, chain ID `cardtestnet-14` and the explicit current-API
flag. Fallback URLs point to that same chain, never the old mainchain: failing over
between independent ledgers would mix incompatible card/account state. There is no
independent fallback node during this temporary period.

Vite embeds these settings at build time. Rebuild and deploy the production frontend;
merging PR356 alone does not switch an existing deployed bundle. Hosting environment
variables override checked-in env files, so verify the browser's actual requests after
deployment. Previously loaded tabs need a reload. Existing mainchain assets and balances
are not migrated by this switch; the website now displays the lxgr ledger.

The original mainchain configuration remains unchanged in `.env`, and the legacy SDK
path is retained. An emergency build with `vite build --mode legacy` selects that old
configuration, provided hosting overrides are absent. This is only an old-chain rollback,
not the configuration for the upcoming chain.

After the independent mainchain starts, update `.env.production` with its verified REST,
RPC, faucet, fallback endpoints and actual new chain ID. Keep the current-API flag enabled
if that chain uses the current protocol. Do not blindly restore `cardtestnet-13` or disable
the adapter. Verify RPC chain ID, gallery/detail reads and owner-controlled wallet signing
before deploying that switch. Never reuse lxgr as a fallback for the independent chain.

## Protocol source

`src/generated/current-chain-proto.json` is generated from Cardchain commit
`fa68808db06201d7102d614c37fc8f18ce08c54a` and Cosmos SDK v0.53.5. The companion
`.sources.json` records every input proto's SHA-256. Regenerate with:

```sh
node scripts/generate-current-chain-proto.cjs /path/to/Cardchain /path/to/cosmos-sdk
```

The generator follows the transaction proto's model imports, preserving field numbers,
wire types, enums and nested message definitions. Go-only/Amino/signer annotations are
parsed as metadata; their annotation imports are not needed for JS wire encoding.
Unexpected imports fail rather than being silently omitted.

The 22 mappings in `currentChainTransactions.ts` cover every Cardchain transaction
currently exposed through `useTx.ts`, plus the four existing gameclient authorization
message names. Unknown methods/fields/enums and unsafe numeric IDs fail closed.
The authz change updates permission type URLs only; it does not modify the gameclient.

Notable differences:
- SaveCardContent → `/cardchain.cardchain.MsgCardSaveContent`, content as UTF-8 bytes.
- AddArtwork → `/cardchain.cardchain.MsgCardArtworkAdd`, image as bytes. The existing
  image data-URL representation is retained, not double-base64 encoded.
- CardVote contains a nested SingleVote, rather than flattened cardId/voteType.
- EncounterCreate uses drawlist and repeated key/value Parameter messages.
- EncounterDo/Close use their own methods on the current chain, not EncounterCreate.
- Card parameters survive the editor model roundtrip and saving.
- The editor sends content and optional artwork in one atomic transaction, with one
  signature request. If the artwork message fails, the content update rolls back too.
  Repeated clicks are blocked while a submission is pending; designated artists still
  receive content-only updates. This batching also retains the legacy message types
  when the legacy client is selected.
- Transaction confirmation is separated from completion/UI callbacks. A UI refresh
  exception after code 0 is reported as a refresh issue, never as an update failure.
  Wallet browser-extension errors (including sidePanel user-gesture restrictions)
  cannot be bypassed by the website; batching avoids an automatic second prompt.

CosmJS 0.39.0 is installed under `*-current` aliases so the legacy client imports
remain at their existing versions. Current-chain signing requires an offline direct
signer, matches creator to an account supplied by that signer, checks the RPC chain ID
before signing and disconnects the temporary client afterwards. Amino-only wallets are
not supported for current custom messages; they receive an explicit error. Signer
connect/disconnect events reinstall the current methods after the legacy SDK refreshes
its module. No private keys or production transactions are used by the tests.

## Verification

```sh
node scripts/test-current-transactions.cjs
node scripts/test-transaction-client-isolation.cjs
node scripts/test-transaction-task.cjs
node scripts/test-card-creator-submit.cjs
node scripts/test-cardobject-compat.cjs
node scripts/test-chain-environments.cjs
npm run build
npm run build:dev
```

Independent Go decoder check (run the second command from the pinned Cardchain checkout):

```sh
TX_FIXTURES_OUT=/tmp/current-tx.json node scripts/test-current-transactions.cjs
go run /path/to/frontend/scripts/verify-current-tx-fixtures.go /tmp/current-tx.json
```

Signed local integration test:

```sh
python3 scripts/test-current-transactions-e2e.py --binary /path/to/cardchaind
```

It starts its own fresh chain on loopback ports 27656/27657/1417/9190, using only newly
created test accounts. It sends an actual signed transaction containing both save-content
and artwork messages and checks that signing is requested exactly once. It queries the
resulting content/image/Unicode/parameters, proves rollback of both changes when the
second message is rejected, checks an unauthorized artist attempt, and verifies signer
and chain-ID guards. It stops its own node on completion.
Temporary test homes contain disposable private keys and must not be published.

The codec tests independently cover all 22 mapped message types; the signed integration
test proves state changes for save-content/artwork, not business-rule success for every
council, voting or encounter operation. Real Keplr/hardware-wallet signing against lxgr
still requires owner-controlled testing; no real player's wallet has been used here.
