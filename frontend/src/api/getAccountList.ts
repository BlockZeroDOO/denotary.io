export interface IAccountList {
  account_names: string[]
  error?: boolean
}

export const getAccountList = async (public_key: string, limit: number, offset: number) => {
  return fetch(`/api/getAccountByPubkey/${public_key}/${limit}/${offset}`)
    .then(r => r.json())
    .then(r => {
      if ('statusCode' in r)
        throw r;
      return r as IAccountList
    });
};
