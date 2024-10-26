export interface IMarket {
  price: string
  volume: number
  change: number
  price_data: {
    x: string
    y: string
  }[],
  price_scale: {
    y: {
      min: number
      max: number
    }
  }
}

export interface INetworkStats {
  user_count: number
  supply: string
  market_cap: string
  max_trx: number
}

export interface IChainHold {
  total_accounts: number
  total_staked: string
  total_rewards: {
    contract: string
    quantity: string
  }[],
  total_claimed: {
    contract: string
    quantity: string
  }[]
}

export interface ITransaction {
  status: string
  cpu_usage_us: number
  net_usage_words: number
  trx: {
    id: string
    signatures: string[]
    compression: string
    packed_context_free_data: string
    context_free_data: []
    packed_trx: string
    transaction: {
      expiration: string
      ref_block_num: number
      ref_block_prefix: number
      max_net_usage_words: number
      max_cpu_usage_ms: number
      delay_sec: number
      context_free_actions: []
      actions: {
        account: string
        name: string
        authorization: [
          {
            actor: string
            permission: string
          }
        ],
        data: {
          contract: string
          price: string
        },
        hex_data: string
      }[],
      transaction_extensions: []
    };
  };
}

export interface IProducer {
  producer: string
  is_active: number
  round_id: number
  join_rounds: number
  skip_rounds: number
  blk: number
  rnd: string
  last_update: number
  approve: string
  approve_date: number
  unclaimed: string
  unpaid_blocks: number
  url: string
  tag: string
  index: number
}

export interface INetworkConfig {
  rndproduce: {
    round_id: number
    round_every_blk: number
    join_bp_by_round: number
    required_part_of_bp: number
    skip_round_to_unactive: number
    last_update: number
  },
  payproduce: {
    next_update: number
    last_update: number
    period: number
    approved: string
    onblock: string
    totalbp: number
  },
  percenthold: {
    percent: number
  },
  networkfee: {
    ram: number
    cpu: number
  }
}

export interface IBlock {
  id: string
  block_num: number
  producer: string
  timestamp: string
  transactions: number
}

export interface IInfo {
  market: Partial<IMarket>
  network_stats: Partial<INetworkStats>
  chain_hold: Partial<IChainHold>
  network: string
  last_block_number: number
  producer: string
  transactions: ITransaction[]
  producers: IProducer[]
  network_config: Partial<INetworkConfig>
  blocks: IBlock[]
  last_producer_size: number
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
