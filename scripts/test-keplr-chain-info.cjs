const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const load = require('./load-typescript-module.cjs');

(async () => {
  const { loadEnv } = await import('vite');
  const root = path.resolve(__dirname, '..');
  const production = loadEnv('production', root);
  const { cardchainKeplrChainInfo } = load(path.join(root, 'src/utils/keplrChainInfo.ts'));
  const info = cardchainKeplrChainInfo({
    chainId: production.VITE_APP_CHAIN_ID,
    chainName: production.VITE_APP_CHAIN_NAME,
    apiURL: production.VITE_API_COSMOS,
    rpcURL: production.VITE_WS_TENDERMINT,
  });

  assert.equal(info.chainName, 'Cardchain (cardtestnet-15)');
  assert.equal(info.rest, 'https://cardchain.crowdcontrol.network/cosmos/');
  assert.equal(info.rpc, 'https://cardchain.crowdcontrol.network/tendermint/');
  assert.deepEqual(info.stakeCurrency, { coinDenom: 'BPF', coinMinimalDenom: 'ubpf', coinDecimals: 6 });
  assert.deepEqual(info.currencies.map(currency => [currency.coinMinimalDenom, currency.coinDecimals]), [['ubpf', 6], ['ucredits', 6]]);
  assert.equal(info.feeCurrencies.length, 1);
  assert.equal(info.feeCurrencies[0].coinMinimalDenom, 'ubpf');
  assert.deepEqual(info.feeCurrencies[0].gasPriceStep, { low: 0, average: 0, high: 0 });
  assert.equal('chainId' in info, false, 'chain ID must keep coming from the connected node');

  const suggested = { chainId: 'cardtestnet-15', chainName: 'CARDTESTNET-15 Network', feeCurrencies: [{ coinDecimals: 0 }], ...info };
  assert.equal(suggested.chainId, 'cardtestnet-15');
  assert.equal(suggested.chainName, 'Cardchain (cardtestnet-15)');
  assert.equal(suggested.feeCurrencies[0].coinDecimals, 6);

  const sources = ['src/stores/useWalletStore.ts', 'src/def-composables/useLogin.ts']
    .map(file => fs.readFileSync(path.join(root, file), 'utf8'));
  for (const source of sources) {
    assert.match(source, /useKeplr\(cardchainKeplrChainInfo\(env\)\)/);
    assert.doesNotMatch(source, /\.useKeplr\(\)/);
  }
  console.log('PASS: Keplr receives the Cardchain chain info with BPF decimals, zero gas prices and same-ledger endpoints.');
})().catch(error => { console.error(error); process.exitCode = 1; });
