export interface IStake {
  staked: number
}

export const getStake = async (account: string) => {
  return fetch(`/api/getStake/${account}`)
    .then(r => r.json())
    .then(r => {
      if ('statusCode' in r)
        throw r;
      return r as IStake
    });
};
