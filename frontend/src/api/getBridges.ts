export interface IBridges {
  network: string
  liquidity: string
  hd_wallets: IHdWallet[]
  tokens: IToken[]
}

interface IHdWallet {
  decimal: number
  wallet: string
  explorer: string
}

export interface IToken {
  symbol: string
  contract: string
  main_contract: string
  main_contract_link: string
  decimal: number
  balance: string
  price: string
  usd: string
}

export const getBridges = async () => {
  return fetch('/api/getBridges')
    .then(r => r.json())
    .then(r => {
      if ('statusCode' in r)
        throw r;
      return r as IBridges[]
    });
};
