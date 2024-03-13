export interface IToken {
  token_contract: string
  token_symbol: string
  swap_token: boolean
  holders: string[][]
  tokens: ITokenDetailed[]
  stat: IStat
  stake: IStake
  price: IPrice
  swap_config: ISwapConfig
  swap_liquidity: ISwapLiquidity
  rates: IRate[]
  error?: boolean
}

interface ITokenDetailed {
  symbol: string
  precision: number
  amount: number
  contract: string
}

interface IStat {
  supply: string
  max_supply: string
  issuer: string
}

interface IStake {
  account: string
  staked: string
}

interface IPrice {
  contract: string
  trade: string
  decimal: number
  price: string
  last_update: number
}

interface ISwapConfig {
  account: string
  token: string
  networks: {
    network: string
    transfer: number
    swapout: number
  }[]
  fee_enabled: number
  swapin_enabled: number
  swapout_enabled: number
  global_swap_period: number
  global_last_swap: number
  global_swap_period_enabled: number
  account_swap_period: number
  account_swap_period_enabled: number
}

interface ISwapLiquidity {
  token: string
  networks: {
    network: string
    available: string
    min_swapin: string
  }[]
}

interface IRate {
  contract: string
  price: string
  last_update: number
}

export const getToken = async (name: string, symbol: string) => {
  return fetch(`/api/getToken/${name}/${symbol}/`)
    .then(r => r.json())
    .then(r => {
      if ('statusCode' in r)
        throw r;
      return r as IToken;
    });
};
