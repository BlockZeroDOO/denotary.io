export interface IActions {
  query_time_ms: number
  cached: boolean
  lib: number
  total: Total
  actions: IActionDetailed[]
}

export interface Total {
  value: number
  relation: string
}

export interface IActionDetailed {
  "@timestamp": string
  timestamp: string
  block_num: number
  trx_id: string
  act: {
    account: string
    name: string
    authorization: {
      actor: string
      permission: string
    }[]
    data: {
      [key: string]: any,
    }
  }
  receipts: {
    receiver: string
    global_sequence: number
    recv_sequence: number
    auth_sequence: {
      account: string
      sequence: number
    }[]
  }[]
  cpu_usage_us: number
  global_sequence: number
  producer: string
  action_ordinal: number
  creator_action_ordinal: number
}

export const getActions = async (
  id: string,
  limit: number,
  skip: number,
  filter?: string
) => {
  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
  });

  if (filter) {
    params.append('filter', filter)
  }

  const url = `/api/getActions/${id}?${params.toString()}`;
  return fetch(url)
    .then(r => r.json())
    .then(r => {
      if ('statusCode' in r)
        throw r;
      return r as IActions
    });
};

export const getTransactions = async (
  id: string,
  limit: number,
  skip: number,
  filter: string,
  after?: string,
  before?: string
) => {
  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
    filter: filter || "*",
    after: after ?? "",
    before: before ?? "",
  });

  const url = `/api/getActions/${id}?${params.toString()}`;

  return fetch(url)
    .then((r) => r.json())
    .then((r) => {
      if ("statusCode" in r) throw r;
      return r as IActions;
    });
};
