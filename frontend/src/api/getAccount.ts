export interface IAccountDetailed {
  account_name: string
  billed_resources: null | {
    account: string
    cpu: string | number
    net: string | number
    ram: string | number
  }
  head_block_num: number
  head_block_time: string
  privileged: boolean
  last_code_update: string
  created: string
  core_liquid_balance: string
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
  self_delegated_bandwidth: {
    from: string
    to: string
    net_weight: string
    cpu_weight: string
  }
  refund_request: any
  rex_info: any
  subjective_cpu_bill_limit: {
    used: number
    available: number
    max: number
  }
  use_cpu: string
  use_net: string
  use_ram: string
}

export interface IBalance {
  staked: number
  unstaked: number
  unstaking: number
  total_balance: string
  balance: any[]
  total_usd_value: string
}

interface IProducer {
  producer: string
  is_active: number
  round_id: number
  join_rounds: number
  skip_rounds: number
  blk: number
  rnd: number
  last_update: number
  approve: string
  approve_date: number
  unclaimed: string
  unpaid_blocks: number
  url: string
  tag: string
  bp: boolean
  index: number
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


interface IResource_cost {
  cpu_fee: number
  net_fee: number
  ram_fee: number
  version: number
}

interface IResource_free {
  cpu: string
  net: string
  ram: string
}

export interface IAccount {
  account: IAccountDetailed
  balance: IBalance
  producer?: IProducer
  address: IAddress
  contract: IContract
  resource_cost: IResource_cost
  resource_free: IResource_free
  swap_token: boolean
  error?: boolean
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
