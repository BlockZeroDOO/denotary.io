import colors from "colors";
import { getHold, getNetworkStats, sleep } from "../helpers/index.js";
import { getBlockList, startBlocksDaemon } from "./blocks.daemon.js";
import { getGlobalInfo, startGlobalDaemon } from "./global.daemon.js";
import { getMarket, startMarketUpdate } from "./market.daemon.js";
import { getProducerList, startProducersDaemon } from "./producers.daemon.js";
import { getTransactionList, startTransactionsDaemon } from "./transactions.daemon.js";
import { startVotersDaemon } from "./voters.daemon.js";
import { startPriceDaemon } from "./prices.daemon.js";

let infoData = {};
let MaxTrx = 0;
const prepareData = async () => {
  try {
    infoData.market = getMarket();
    infoData.network_stats = await getNetworkStats();
    infoData.chain_hold = await getHold();
    try {
      infoData.network_stats.market_cap = parseFloat(parseFloat(infoData.network_stats.supply) * parseFloat(infoData.market.price)).toFixed(4);
    } catch (e) { }
	let syst = process.env.REACT_APP_SYSTEM_TOKEN_NAME;
    infoData.network = syst == 'GFT' ? 'testnet' : 'mainnet';
    infoData.last_block_number = getBlockList()[0].block_num;
    infoData.producer = getBlockList()[0].producer;
    infoData.transactions = getTransactionList();
    infoData.global = getGlobalInfo();
    infoData.producers = getProducerList();
    infoData.blocks = getBlockList().map((item) => {
      var length = 0;
      if (typeof item.transactions == 'object') {
        length = item.transactions.length;
      }
      if (MaxTrx <= length) { MaxTrx = length; }
      return {
        id: item.id,
        block_num: item.block_num,
        producer: item.producer,
        timestamp: item.timestamp,
        transactions: length
      };
    });
    infoData.network_stats.max_trx = MaxTrx;
  } catch (e) {
    console.log('[daemons/index.js prepareData] CATCH:'.red, e.message);
    infoData = {};
  }
};

export const getInfo = () => {
	return infoData;
};

export const startInfoDaemon = async () => {
	await startGlobalDaemon();
	await startBlocksDaemon();
	await startTransactionsDaemon();
	await startProducersDaemon();
	prepareData();
	await sleep(1000);
	startInfoDaemon();
};

export const startSlowDaemon = async () => {
	await startMarketUpdate();
	await startVotersDaemon();
	await startPriceDaemon();
	await sleep(1000 * 1 * 60); //1m
	startSlowDaemon();
};
