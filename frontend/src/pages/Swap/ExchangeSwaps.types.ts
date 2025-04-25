export interface Pool {
  contract: string;
  owner: string;
  ticker: string;
  price: string;
  v_price: any;
  h_price: any;
  token: string;
  v_token: any;
  market: string;
  v_market: any;
  lp: string;
}

export interface ITablePool {
  rows: Array<Pool>;
  more: boolean;
  next_key: string;
}

export interface Config {
  percent: string
  version: number
}

export interface ITableConfig {
  rows: Array<Config>;
  more: boolean;
  next_key: string;
}

export interface IErrorResponse {
  code: number;
  error: true;
  message: string;
}

export type ApiResponse<T> = T | IErrorResponse;