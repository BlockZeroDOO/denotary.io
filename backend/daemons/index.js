import colors from "colors";
import { getHold, getNetworkStats, sleep } from "../helpers/index.js";
import { getBlockList, startBlocksDaemon } from "./blocks.daemon.js";
import { getMarket, startMarketUpdate } from "./market.daemon.js";
import { startProducersDaemon, getProducerList, getLastProducerSize, getNetworkConfig } from "./producers.daemon.js";
import { getTransactionList, getTransactionMax, startTransactionsDaemon } from "./transactions.daemon.js";
import { startPriceDaemon, getConfig } from "./prices.daemon.js";
import { startTypesDaemon } from "./types.daemon.js";
import { startResourcesDaemon } from "./resources.daemon.js";
import { startBridgesDaemon } from "./bridges.daemon.js";

let walletConfig = {
	 tokens: [
		{ contract: 'eosio.token', decimal: 4, symbol: 'GFL', networks: [ 'GF' ] }
	 ],
	 contracts: [
		{
			name: 'GLOBALFORCE HOLDER',
			contract: [ 'gf.hold' ],
			actions: [
				{ stake: { from: 'user', quantity: 'asset', memo: 'string' } },
				{ unstake: { from: 'user', quantity: 'asset' } },
				{ claim: { account: 'user' } }
			],
			ink: 'https://globalforce.io'
		}
	 ],
	 version: '1.3.0'
};

export const getWalletConfig = () => {
	return walletConfig;
};

const prepareWalletConfig = async () => {
	//let syst = process.env.REACT_APP_SYSTEM_TOKEN_NAME;
	//walletConfig.network = syst == 'GFL' ? 'mainnet' : 'testnet';
	try {
		const priceConfigs = getConfig();
		if(priceConfigs.length > 0){
			var v = 0;
			walletConfig.tokens = [];
			for (var i = 0; i < priceConfigs.length; i++) {
				v++;
				var conf = priceConfigs[i];
				var networks = [];
				for (var ii = 0; ii < conf.networks.length; ii++) {
					v++;
					networks.push(conf.networks[ii].network);
				}
				/*
				contract	token	decimal	networks
				gf.avax	AVAX	8	[{"network":"GF","transfer":0,"swapout":0},{"network":"AVAX","transfer":0,"swapout":0}]
				*/
				walletConfig.tokens.push({
					contract: conf.contract,
					decimal: conf.decimal,
					symbol: conf.token,
					networks: networks
				});
			}
			walletConfig.version = '1.4.'+v;
		}
	} catch (e) {
		console.log('[daemons/index.js prepareWalletConfig] CATCH:'.red, e.message);
	}
};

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
	await prepareWalletConfig();
	await sleep(1000 * 1 * 20); //20sec
	startSlowDaemon();
};