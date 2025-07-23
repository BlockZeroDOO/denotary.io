export interface ITable {
  rows: any[]
  more: boolean
  next_key: string
}

export const getTable = async (
  code: string,
  table: string,
  scope: string,
  limit: string,
  upper_bound?: string,
  lower_bound?: string,
  index_position?: number,
  key_type?: string,
) => {
  return fetch(`/api/getTable/${code}/${table}/${scope}/${limit}`,
    {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        index_position: index_position,
        key_type: key_type,
        upper_bound: upper_bound,
        lower_bound: lower_bound
      })
    }
  )
    .then(r => r.json())
    .then(r => {
      if ('statusCode' in r)
        throw r;
      return r as ITable
    });
};
