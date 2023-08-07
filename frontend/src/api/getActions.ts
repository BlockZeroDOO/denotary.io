export interface IActions {
  last_irreversible_block: number
  actions: IActionDetailed[]
}

export interface IActionDetailed {
  account_action_seq: number
  global_action_seq: number
  block_num: number
  block_time: string
  action_trace: {
    action_ordinal: number
    creator_action_ordinal: number
    receipt: {
      receiver: string
      global_sequence: number
      recv_sequence: number
      auth_sequence: {
        account: string
        sequence: number
      }[]
    }
    receiver: string
    act: {
      account: string
      name: string
      authorization: {
        actor: string
        permission: string
      }[]
      data: {
        account?: string
        address?: {
          network: string
          type: string
          address: string
        }[]
        payer?: string
        quantity?: string
        trx_id?: string
        from?: string
        to?: string
        amount?: number
        symbol?: string
        memo?: string
        stake_cpu_quantity?: number
        stake_net_quantity?: number
        receiver?: string
        transfer?: boolean
        contract: string
        price: string
      }
    }
    trx_id: string
    block_num: number
    block_time: string
  }
}

export const getActions = async (id: string, from: number, offset: number) => {
  return fetch(`/api/getActions/${id}/${from}/${offset}`)
    .then(r => r.json())
    .then(r => {
      if ('statusCode' in r)
        throw r;
      return r as IActions
    });
};
