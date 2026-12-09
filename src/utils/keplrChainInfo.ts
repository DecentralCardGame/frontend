type KeplrCurrency = {
  coinDenom: string;
  coinMinimalDenom: string;
  coinDecimals: number;
};

type KeplrFeeCurrency = KeplrCurrency & {
  gasPriceStep: { low: number; average: number; high: number };
};

type KeplrChainEnvironment = {
  chainId: string;
  chainName?: string;
  apiURL: string;
  rpcURL: string;
};

const bpf: KeplrCurrency = { coinDenom: 'BPF', coinMinimalDenom: 'ubpf', coinDecimals: 6 };
const credits: KeplrCurrency = { coinDenom: 'CREDITS', coinMinimalDenom: 'ucredits', coinDecimals: 6 };
const zeroFeeBpf: KeplrFeeCurrency = { ...bpf, gasPriceStep: { low: 0, average: 0, high: 0 } };

export const cardchainKeplrChainInfo = (environment: KeplrChainEnvironment) => ({
  chainName: `${environment.chainName || 'Cardchain'} (${environment.chainId})`,
  rpc: environment.rpcURL,
  rest: environment.apiURL,
  stakeCurrency: bpf,
  currencies: [bpf, credits],
  feeCurrencies: [zeroFeeBpf],
});
