interface IActions {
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
      header: {
        timestamp: number
        producer: string
        confirmed: number
        previous: string
        transaction_mroot: string
        action_mroot: string
        schedule_version: number
        new_producers: any
      }
      id?: string
      cname?: string
      desc?: string
      from?: string
      quantity?: string
      memo?: string
      mutables?: string
      tname?: string
      creatorfee?: string
      url?: string
      asset_id?: string
      freezetime?: string
      lifetime?: string
      immutable?: string
      anybody?: string
      owner?: string
      to?: string
      amount?: number
      symbol?: string
      contract?: string
      price?: string
      stake_cpu_quantity?: string
      stake_net_quantity?: string
      receiver?: string,
      transfer?: boolean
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

export const getActions = async (id: string, limit: number, skip: number, filter: string) => {
  return fetch(`/api/getActions/${id}/${limit}/${skip}/${filter}`)
    .then(r => r.json())
    .then(r => {
      if ('statusCode' in r)
        throw r;
      return r as IActions
    });
};
