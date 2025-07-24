export interface ITransaction {
  error?: boolean
  query_time_ms: number;
  executed: boolean;
  cache_expires_in: number;
  trx_id: string;
  lib: number;
  cached_lib: boolean;
  actions: Array<{
    action_ordinal: number;
    creator_action_ordinal: number;
    act: {
      account: string;
      name: string;
      authorization: Array<{
        actor: string;
        permission: string;
      }>;
      data: {
        id: string;
        contract: string;
        price: string;
      };
    };
    context_free: boolean;
    elapsed: string;
    "@timestamp": string;
    block_num: number;
    producer: string;
    trx_id: string;
    global_sequence: number;
    cpu_usage_us: number;
    net_usage_words: number;
    signatures: Array<string>;
    inline_count: number;
    inline_filtered: boolean;
    receipts: Array<{
      receiver: string;
      global_sequence: string;
      recv_sequence: string;
      auth_sequence: Array<{
        account: string;
        sequence: string;
      }>;
    }>;
    code_sequence: number;
    abi_sequence: number;
    notified: Array<string>;
    timestamp: string;
  }>;
}

export const getTransaction = async (id: string) => {
  return fetch(`/api/getTransaction/${id}`)
    .then(r => r.json())
    .then(r => {
      if ('statusCode' in r)
        throw r;
      return r as ITransaction;
    });
};
