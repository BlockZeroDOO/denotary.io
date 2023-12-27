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
  cdesc: string
  cowner: string
  towner: string
  tcreator: string
  tcreatorfee: number
  turl: string
  asset_id: number
  base64: string
  sell: number
  price: string
  token: string
  order_id: string
  tstake: number
  tfreezetime: number
  tlifetime: number
  idata: string
  mdata: string
  last_update: number
  usdt: string
}

export const getNFT = async (by: string, query: string) => {
  return fetch(`/api/getNft/${by}/${query}/desc/0/100`)
    .then(r => r.json())
    .then(r => {
      if ('statusCode' in r)
        throw r;
      return r as INFT
    });
};
