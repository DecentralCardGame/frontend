const assert = require('node:assert/strict');
const path = require('node:path');
(async () => {
  const { loadEnv } = await import('vite');
  const root = path.resolve(__dirname, '..');
  const development = loadEnv('development', root);
  assert.equal(development.VITE_API_COSMOS, 'https://lxgr.xyz:1318');
  assert.equal(development.VITE_WS_TENDERMINT, 'https://lxgr.xyz:26658');
  assert.equal(development.VITE_APP_CHAIN_ID, 'cardtestnet-14');
  assert.equal(development.VITE_APP_DEVELOPMENT_CHAIN_API, 'true');
  const production = loadEnv('production', root);
  assert.equal(production.VITE_API_COSMOS, 'https://cardchain.crowdcontrol.network/cosmos/');
  assert.equal(production.VITE_WS_TENDERMINT, 'https://cardchain.crowdcontrol.network/tendermint/');
  assert.equal(production.VITE_APP_FAUCET, 'https://cardchain.crowdcontrol.network/faucet/claimTokens');
  assert.equal(production.VITE_APP_CHAIN_ID, 'cardtestnet-15');
  assert.equal(production.VITE_APP_DEVELOPMENT_CHAIN_API, 'true');
  for (const key of ['VITE_API_COSMOS', 'VITE_WS_TENDERMINT', 'VITE_APP_FAUCET', 'VITE_API_COSMOS_FALLBACK', 'VITE_WS_TENDERMINT_FALLBACK', 'VITE_APP_FAUCET_FALLBACK']) {
    assert.doesNotMatch(production[key], /lxgr/, `${key} must not reach the independent lxgr ledger`);
  }
  assert.equal(production.VITE_API_COSMOS_FALLBACK, production.VITE_API_COSMOS);
  assert.equal(production.VITE_WS_TENDERMINT_FALLBACK, production.VITE_WS_TENDERMINT);
  assert.equal(production.VITE_APP_FAUCET_FALLBACK, production.VITE_APP_FAUCET);
  const legacy = loadEnv('legacy', root);
  assert.equal(legacy.VITE_API_COSMOS, 'https://cardchain.crowdcontrol.network/cosmos/');
  assert.equal(legacy.VITE_WS_TENDERMINT, 'https://cardchain.crowdcontrol.network/tendermint/');
  assert.equal(legacy.VITE_APP_CHAIN_ID, 'cardtestnet-13');
  assert.notEqual(legacy.VITE_APP_DEVELOPMENT_CHAIN_API, 'true');
  console.log('PASS: production selects cardtestnet-15 with current adapters and same-chain fallbacks; development stays on lxgr; legacy configuration remains available.');
})().catch(error => { console.error(error); process.exitCode = 1; });
