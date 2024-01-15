export interface IBlock {
  id: string;
  block_num: number;
  producer: string;
  timestamp: string;
  transactions: number;
}

export interface IProducer {
  owner: string,
  total_votes: number,
  producer_key: string,
  is_active: number,
  url: string,
  unpaid_blocks: number,
  last_claim_time: string,
  location: number,
  tag: string;
  index: number,
  rewards: number,
  approve_date: number,
  unclaimed: string
}


export interface IGlobal {
  max_block_net_usage: number;
  target_block_net_usage_pct: number;
  max_transaction_net_usage: number;
  base_per_transaction_net_usage: number;
  net_usage_leeway: number;
  context_free_discount_net_usage_num: number;
  context_free_discount_net_usage_den: number;
  max_block_cpu_usage: number;
  target_block_cpu_usage_pct: number;
  max_transaction_cpu_usage: number;
  min_transaction_cpu_usage: number;
  max_transaction_lifetime: number;
  deferred_trx_expiration_window: number;
  max_transaction_delay: number;
  max_inline_action_size: number;
  max_inline_action_depth: number;
  max_authority_depth: number;
  max_ram_size: string;
  total_ram_bytes_reserved: string;
  total_ram_stake: string;
  last_producer_schedule_update: string;
  last_pervote_bucket_fill: string;
  pervote_bucket: number;
  perblock_bucket: string;
  total_unpaid_blocks: number;
  total_activated_stake: string;
  thresh_activated_stake_time: string;
  last_producer_schedule_size: number;
  total_producer_vote_weight: string;
  last_name_close: string;
}


export interface ITransaction {
  status: string;
  cpu_usage_us: number;
  net_usage_words: number;
  trx: {
    id: string,
    signatures: string[],
    compression: string,
    packed_context_free_data: string,
    context_free_data: [],
    packed_trx: string,
    transaction: {
      expiration: string,
      ref_block_num: number;
      ref_block_prefix: number;
      max_net_usage_words: number;
      max_cpu_usage_ms: number;
      delay_sec: number;
      context_free_actions: [],
      actions: {
        account: string;
        name: string;
        authorization: [
          {
            actor: string;
            permission: string;
          }
        ],
        data: {
          contract: string;
          price: string;
        },
        hex_data: string;
      }[],
      transaction_extensions: [];
    };
  };
}

export interface IChainHold {
  total_accounts: number;
  total_staked: string;
  total_rewards: {
    contract: string;
    quantity: string;
  }[];
  total_claimed: {
    contract: string;
    quantity: string;
  }[];
}

export interface INetworkStats {
  user_count: number;
  supply: string;
  market_cap: string;
  max_trx: number;
}

export interface IMarket {
  price: string;
  volume: number;
  change: number;
  price_data: {
    x: string,
    y: string;
  }[],
  price_scale: {
    y: {
      min: number;
      max: number;
    };
  };
}

export interface IInfo {
  blocks: IBlock[];
  producers: IProducer[],
  global: Partial<IGlobal>,
  transactions: ITransaction[],
  producer: string,
  last_block_number: number,
  chain_hold: Partial<IChainHold>,
  network_stats: Partial<INetworkStats>,
  market: Partial<IMarket>;
  network: string
}

export const getInfo = async () => {
  return await fetch('/api/getInfo')
    .then(r => r.json())
    .then(r => {
      if ('statusCode' in r)
        throw r;
      return r as IInfo;
    });
};
