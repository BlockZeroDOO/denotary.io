interface INFT {
  total: number
  result: IResult[]
  LIMIT: number
  POSITION: number
}

export interface IResult {
  tid: string
  cid: number
  tname: string
  cname: string
  towner: string
  tcreator: string
  tcreatorfee: number
  turl: string
  asset_id: number
  base64: string
  sell: number
  price: string
  token: string
  tstake: number
  tfreezetime: number
  tlifetime: number
  idata: string
  mdata: string
  last_update: number
}

export const getNFT = async (account: string) => {
  return fetch(`/api/getNft/towner/${account}/desc/0/100`, { method: 'POST' })
    .then(r => r.json())
    .then(r => {
      if ('statusCode' in r)
        throw r;
      return r as INFT
    });
};
