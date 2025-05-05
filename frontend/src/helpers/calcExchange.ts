export class DexConfig {
  version: bigint;
  percent: string;

  constructor(version: bigint, percent: string) {
    this.version = version;
    this.percent = percent;
  }

  getFee(): number {
    return parseFloat(this.percent);
  }

  calcFee(amount: number, dec: number): number {
    if (dec < 0) {
      throw new Error("Dec cant be less or equal zero. Please contact with developer");
    }

    const zero = 0;
    const st_zero = zero.toFixed(dec);
    const minValueStr = st_zero.length >= 3 ? st_zero.slice(0, -1) + "1" : st_zero;
    const minValue = parseFloat(minValueStr);

    const res = amount * this.getFee();
    if (res < minValue) {
      throw new Error("Fee is less than the minimum amount");
    } else {
      return res;
    }
  }
}

export class AssetClass {
  symbol: string;
  amount: number;

  constructor(symbol: string = "", amount: number = 0) {
    this.symbol = symbol;
    this.amount = amount;
  }

  static getAsset(_asset: string): AssetClass {
    const raw_asset = _asset.split(' ');
    const amount = raw_asset[0];
    const symbol = raw_asset[1];
    return new AssetClass(symbol, parseFloat(amount));
  }
}

export class Pool {
  contract: string;
  owner: string;
  ticker: string;
  price: string;
  v_price: string;
  h_price: string;
  token: string;
  v_token: string;
  market: string;
  v_market: string;
  lp: string;
  isTestnet: boolean;

  constructor(data: {
    contract: string;
    owner: string;
    ticker: string;
    price: string;
    v_price: string;
    h_price: string;
    token: string;
    v_token: string;
    market: string;
    v_market: string;
    lp: string;
  }, isTestnet: boolean) {
    this.contract = data.contract;
    this.owner = data.owner;
    this.ticker = data.ticker;
    this.price = data.price;
    this.v_price = data.v_price;
    this.h_price = data.h_price;
    this.token = data.token;
    this.v_token = data.v_token;
    this.market = data.market;
    this.v_market = data.v_market;
    this.lp = data.lp;
    this.isTestnet = isTestnet;
  }

  Market(): Asset {
    return new Asset(this.market);
  }

  Price(): Asset {
    return new Asset(this.price);
  }

  Token(): Asset {
    return new Asset(this.token);
  }

  V_token(): bigint {
    return BigInt(this.v_token);
  }

  V_market(): bigint {
    return BigInt(this.v_market);
  }

  V_price(): bigint {
    return BigInt(this.v_price);
  }

  Lp(): Asset {
    return new Asset(this.lp);
  }

  deposit(get_market: number): AssetClass[] {
    const u_token = (get_market * 1e8 / Number(this.V_price())) * 1e8;
    const _token = new AssetClass(this.token.split(' ')[1], u_token / 1e8);
    const symbol = this.isTestnet ? 'GFT' : 'GFL';
    return [
      _token,
      new AssetClass(symbol, get_market)
    ];
  }

  static calcExchange(
    contract: Pool,
    memo: Pool | null,
    eosio: Pool,
    quantity: string,
    config: DexConfig
  ): Array<{result: Asset, feeIn: Asset, feeOut: Asset}> {
    let target: Pool = contract;
    const res: Array<{result: Asset, feeIn: Asset, feeOut: Asset}> = [];

    if (contract.contract === "eosio.token") {
      target = memo!;
      res.push(Pool.trade(contract, target, new Asset(quantity), config, contract.isTestnet));
    } else {
      if (memo !== null) {
        target = memo;
        res.push(Pool.trade(target, contract, new Asset(quantity), config, target.isTestnet));
        res.push(Pool.trade(eosio, target, res[0].result, config, eosio.isTestnet));
      } else {
        res.push(Pool.trade(contract, target, new Asset(quantity), config, contract.isTestnet));
      }
    }

    return res;
  }

  static trade(
    contract: Pool,
    target: Pool,
    quantity: Asset,
    config: DexConfig,
    isTestnet: boolean
  ): {result: Asset, feeIn: Asset, feeOut: Asset} {
    if (!config) {
      throw new Error("Config is null");
    }

    const pool = target;
    if (!pool) {
      throw new Error(`Pool is not created`);
    }

    const symbol = isTestnet ? 'GFT' : 'GFL';
    let exchange = new Asset(0n, new AssetSymbol(symbol, 4));
    let vMarket = pool.V_market();
    let vToken = pool.V_token();

    if (contract.contract === "eosio.token") {
      // Buy operation
      if (pool.Market().symbol.name !== quantity.symbol.name) {
        throw new Error(`Swap [${target.contract}] symbol different [${pool.Market().symbol.name}] [${quantity.symbol.name}]`);
      }

      if (pool.Market().amount / 100n < quantity.amount) {
        throw new Error(`Swap [${target.Market().symbol.name}] maximum 1% of pool [${new Asset(pool.Market().amount / 100n, pool.Market().symbol)}]`);
      }

      const feeIn = new Asset(0n, new AssetSymbol(symbol, 4));
      const feeOut = new Asset(0n, pool.Token().symbol);

      // Calculate IN fee
      feeIn.amount = BigInt(Math.floor(Number(quantity.amount) * config.getFee()));
      console.log(`feein: ${feeIn}`);

      if (feeIn.equals(new Asset(0n, new AssetSymbol(symbol, 4)))) {
        throw new Error("feeIn cant be less or equal then zero");
      }
      quantity.amount -= feeIn.amount;
      console.log(`amount after feein: ${quantity}`);

      // Calculate pool price
      const newPoolMarket = vMarket + Asset.to64(quantity);
      const k = vToken * vMarket;
      const res = vToken * newPoolMarket;
      const diff = res - k;
      const sum = diff / newPoolMarket;

      // Update pool MARKET
      vMarket = newPoolMarket;

      // Calculate buy amount
      const buy = Asset.from64(sum, pool.Token());
      console.log(`Amount before feeout ${buy}`);
      // Calculate OUT fee
      feeOut.amount = BigInt(Math.floor(Number(buy.amount) * config.getFee()));
      console.log(`feeout: ${feeOut}`);
      if (feeOut.equals(new Asset(0n, pool.Token().symbol))) {
        throw new Error("feeOut cant be less or equal then zero");
      }
      buy.amount -= feeOut.amount;
      console.log(`amount after feeout: ${buy}`);

      // Push back IN fee
      const updatedPoolMarket = vMarket + Asset.to64(feeIn);
      vMarket = updatedPoolMarket;

      // Update pool TOKEN
      const sumAfterFee = sum - (sum - Asset.to64(buy));
      vToken -= sumAfterFee;
      console.log(`feein: ${feeIn}; feeout ${feeOut}`);
      return { result: buy, feeIn, feeOut };
    } else {
      // Sell operation
      if (pool.Token().symbol.name !== quantity.symbol.name) {
        throw new Error(`Swap [${target.contract}] symbol different [${pool.Token().symbol.name}] [${quantity.symbol.name}]`);
      }

      if (pool.Token().amount / 100n < quantity.amount) {
        throw new Error(`Swap [${target.Token().symbol.name}] maximum 1% of pool [${new Asset(pool.Token().amount / 100n, pool.Token().symbol)}]`);
      }

      const feeIn = new Asset(0n, pool.Token().symbol);
      const feeOut = new Asset(0n, new AssetSymbol(symbol, 4));

      // Calculate IN fee
      feeIn.amount = BigInt(Math.floor(Number(quantity.amount) * config.getFee()));
      if (feeIn.equals(new Asset(0n, pool.Token().symbol))) {
        throw new Error("feeIn cant be less or equal then zero");
      }
      quantity.amount -= feeIn.amount;

      // Calculate pool price
      const newPoolToken = vToken + Asset.to64(quantity);
      const k = vToken * vMarket;
      const res = vMarket * newPoolToken;
      const diff = res - k;
      const sum = diff / newPoolToken;

      // Update pool TOKEN
      vToken = newPoolToken;

      // Calculate sell amount
      const sell = Asset.from64(sum, pool.Market());

      // Calculate OUT fee
      feeOut.amount = BigInt(Math.floor(Number(sell.amount) * config.getFee()));
      if (feeOut.equals(new Asset(0n, new AssetSymbol(symbol, 4)))) {
        throw new Error("feeOut cant be less or equal then zero");
      }
      sell.amount -= feeOut.amount;

      // Push back IN fee
      const updatedPoolToken = vToken + Asset.to64(feeIn);
      vToken = updatedPoolToken;

      // Update pool MARKET
      const sumAfterFee = sum - (sum - Asset.to64(sell));
      vMarket -= sumAfterFee;

      exchange = sell;
      console.log(`feein: ${feeIn}; feeout ${feeOut}`);
      return { result: exchange, feeIn, feeOut };
    }
  }
}

export class Asset {
  amount: bigint;
  symbol: AssetSymbol;

  constructor(asset: string);
  constructor(amount: bigint, symbol: AssetSymbol);
  constructor(arg1: string | bigint, arg2?: AssetSymbol) {
    if (typeof arg1 === 'string') {
      const raw_asset = arg1.split(' ');
      const raw_amount = raw_asset[0].split('.');
      this.amount = BigInt(raw_asset[0].replace('.', ''));
      this.symbol = new AssetSymbol(raw_asset[1], raw_amount[1] ? raw_amount[1].length : 0);
    } else {
      this.amount = arg1;
      this.symbol = arg2!;
    }
  }

  equals(other: Asset): boolean {
    return this.toString() === other.toString();
  }

  toString(): string {
    const decimalAmount = Number(this.amount) / Math.pow(10, this.symbol.precision);
    return `${decimalAmount.toFixed(this.symbol.precision)} ${this.symbol.name}`;
  }

  static to64(quantity: Asset): bigint {
    let precision = 0n;
    if (quantity.symbol.precision >= 4 && quantity.symbol.precision <= 8) {
      precision = BigInt(Math.pow(10, 8 - quantity.symbol.precision));
    } else {
      throw new Error("Fail convert to precision");
    }
    return quantity.amount * precision;
  }

  static from64(amount: bigint, origin: Asset, round: boolean = false): Asset {
    origin.amount = 0n;
    let precision = 0n;
    if (origin.symbol.precision >= 4 && origin.symbol.precision <= 8) {
      precision = BigInt(Math.pow(10, 8 - origin.symbol.precision));
    } else {
      throw new Error("Fail convert to precision");
    }

    if (round) {
      origin.amount = BigInt(Math.ceil(Number(amount) / Number(precision)));
    } else {
      origin.amount = BigInt(Math.floor(Number(amount) / Number(precision)));
    }
    return origin;
  }
}

export class AssetSymbol {
  name: string;
  precision: number;

  constructor(name: string, precision: number) {
    this.name = name;
    this.precision = precision;
  }

  equals(other: AssetSymbol): boolean {
    return this.name === other.name && this.precision === other.precision;
  }
}