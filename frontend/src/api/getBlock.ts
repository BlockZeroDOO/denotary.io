export type IBlock = {
  timestamp: string;
  producer: string;
  confirmed: number;
  previous: string;
  transaction_mroot: string;
  action_mroot: string;
  schedule_version: number;
  new_producers: any;
  header_extensions: Array<any>;
  producer_signature: string;
  transactions: Array<{
    status: string;
    cpu_usage_us: number;
    net_usage_words: number;
    trx: {
      id: string;
      signatures: Array<string>;
      compression: string;
      packed_context_free_data: string;
      context_free_data: Array<any>;
      packed_trx: string;
      transaction: {
        expiration: string;
        ref_block_num: number;
        ref_block_prefix: number;
        max_net_usage_words: number;
        max_cpu_usage_ms: number;
        delay_sec: number;
        context_free_actions: Array<any>;
        actions: Array<{
          account: string;
          name: string;
          authorization: Array<{
            actor: string;
            permission: string;
          }>;
          data: {
            contract: string;
            price: string;
          };
          hex_data: string;
        }>;
        transaction_extensions: Array<any>;
      };
    };
  }>;
  block_extensions: Array<any>;
  id: string;
  block_num: number;
  ref_block_prefix: number;
  code: number
};

export const getBlock = async (number: number) => {
  return fetch(`/api/getBlock/${number}`)
    .then(r => r.json())
    .then(r => {
      if ('statusCode' in r)
        throw r;
      return r as IBlock;
    });
};
