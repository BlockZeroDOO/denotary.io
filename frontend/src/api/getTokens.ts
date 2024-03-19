interface ITokens {
  account: string
  tokens: ITokenInfo[]
  query_time_ms: number
}

interface ITokenInfo {
  symbol: string
  precision: number
  amount: number
  contract: string
  swap_token: boolean
  usdt: string
}

export const getTokens = async (id: string) => {
  return fetch(`/api/getTokens/${id}/`)
    .then(r => r.json())
    .then(r => {
      if ('statusCode' in r)
        throw r;
      return r as ITokens;
    });
};
