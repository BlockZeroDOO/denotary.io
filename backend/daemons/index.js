import colors from "colors";
import { getHold, getNetworkStats, sleep } from "../helpers/index.js";
import { getBlockList, startBlocksDaemon } from "./blocks.daemon.js";
import { getMarket, startMarketUpdate } from "./market.daemon.js";
import { startProducersDaemon, getProducerList, getLastProducerSize, getNetworkConfig } from "./producers.daemon.js";
import { getTransactionList, getTransactionMax, startTransactionsDaemon } from "./transactions.daemon.js";
import { startPriceDaemon } from "./prices.daemon.js";
import { startTypesDaemon } from "./types.daemon.js";
import { startResourcesDaemon } from "./resources.daemon.js";
import { startBridgesDaemon } from "./bridges.daemon.js";

let infoData = {};
const prepareData = async () => {
	var info = {};
	try {
		info.market = getMarket();
		info.network_stats = await getNetworkStats();
		info.chain_hold = await getHold();
		try {
			info.network_stats.market_cap = parseFloat(parseFloat(info.network_stats.supply) * parseFloat(info.market.price)).toFixed(4);
		} catch (e) { }
		let syst = process.env.REACT_APP_SYSTEM_TOKEN_NAME;
		info.network = syst == 'GFL' ? 'mainnet' : 'testnet';
		info.last_block_number = getBlockList()[0].block_num;
		info.producer = getBlockList()[0].producer;
		info.transactions = getTransactionList();
		info.producers = getProducerList().map((elem, index) => {
			if (elem.producer == info.producer) {
				elem.tag = 'Produced';
			} else {
				elem.tag = 'Active';
			}
			return elem;
		});
		info.network_config = getNetworkConfig();
		info.blocks = getBlockList().map((item) => {
			var length = 0;
			if (typeof item.transactions == 'object') {
				length = item.transactions.length;
			}
			return {
				id: item.id,
				block_num: item.block_num,
				producer: item.producer,
				timestamp: item.timestamp,
				transactions: length
			};
		});
		info.network_stats.max_trx = getTransactionMax();
		info.last_producer_size = getLastProducerSize();
		infoData = info;
	} catch (e) {
		console.log('[daemons/index.js prepareData] CATCH:'.red, e.message);
	}
};

export const getInfo = () => {
	return infoData;
};

export const startInfoDaemon = async () => {
	await startBlocksDaemon();
	await startTransactionsDaemon();
	await startProducersDaemon();
	await prepareData();
	await sleep(1000);
	startInfoDaemon();
};

export const startSlowDaemon = async () => {
	await startTypesDaemon();
	await startMarketUpdate();
	await startPriceDaemon();
	await startTypesDaemon();
	await startResourcesDaemon();
	await startBridgesDaemon();
	await sleep(1000 * 1 * 20); //20sec
	startSlowDaemon();
};