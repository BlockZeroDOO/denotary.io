export interface IAccount {
  account: IAccountDetailed
  balance: IBalance
  producer?: IProducer
  address: IAddress
  contract: IContract
}

export interface IAccountDetailed {
  account_name: string
  head_block_num: number
  head_block_time: string
  privileged: boolean
  last_code_update: string
  created: string
  core_liquid_balance: string
  ram_quota: number
  net_weight: number
  cpu_weight: number
  net_limit: {
    used: number
    available: number
    max: number
  }
  cpu_limit: {
    used: number
    available: number
    max: number
  }
  ram_usage: number
  permissions: {
    perm_name: string
    parent: string
    required_auth: {
      threshold: number
      keys: {
        key: string
        weight: number
      }[]
      accounts: any[]
      waits: any[]
    }
  }[]
  total_resources: {
    owner: string
    net_weight: string
    cpu_weight: string
    ram_bytes: number
  }
  self_delegated_bandwidth: {
    from: string
    to: string
    net_weight: string
    cpu_weight: string
  }
  refund_request: any
  voter_info: {
    owner: string
    proxy: string
    producers: string[]
    staked: number
    last_vote_weight: string
    proxied_vote_weight: string
    is_proxy: number
    flags1: number
    reserved2: number
    reserved3: string
    votedBy: string[]
  }
  rex_info: any
  subjective_cpu_bill_limit: {
    used: number
    available: number
    max: number
  }
}

export interface IBalance {
  staked: number
  unstaked: number
  unstaking: number
  total_balance: string
  balance: any[]
  total_usd_value: string
}

export interface IProducer {
  owner: string
  total_votes: number
  producer_key: string
  is_active: number
  url: string
  unpaid_blocks: number
  last_claim_time: string
  location: number
  producer_authority: [string, {
    threshold: number
    keys: {
      key: string
      weight: number
    }[]
  }]
  tag: string
  index: number
  rate: number
  rewards: number
  incoming_blocks: number
  position: number
  bp: boolean
}

export interface IAddress {
  account: string
  address: {
    network: string
    type: string
    address: string
  }[]
  last_update: number
}

export interface IContract {
  actions: {
    name: string
    type: string
    ricardian_contract: string
  }[]
  structs: {
    name: string
    base: string
    fields: {
      name: string
      type: string
    }[]
  }[]
  tables: {
    name: string
    index_type: string
    key_names: any[]
    key_types: any[]
    type: string
  }[]
  types: any[]
}

export const getAccount = async (id: string) => {
  return fetch(`/api/getAccount/${id}/`)
    .then(r => r.json())
    .then(r => {
      if ('statusCode' in r)
        throw r;
      return r as IAccount
    });
};
