import colors from "colors";
import { api } from "../helpers/index.js";

let PRICES_INFO = [];

export const startPriceDaemon = async () => {
	try {
		var prices = [];
		var more = true;
		var lower_bound = null;
		do {
			const load = await api('POST', 'chain', 'get_table_rows', {
				code: 'gf.price',
				scope: 'gf.price',
				table: 'prices',
				lower_bound: lower_bound,
				limit: 500,
				json: true
			});
			if(load.error){ return; }
			more = load.more;
			if (load.rows.length > 0) {
				lower_bound = load.rows.slice(-1).pop()['contract'];
				if (load.more) {
					load.rows.pop();
				}
				prices = prices.concat(load.rows);
			}
		} while (more);
		PRICES_INFO = prices;
		console.log('[daemons startPriceDaemon] LOADED PRICES:'.yellow, PRICES_INFO.length);
	} catch (e) {
		console.log('[daemons startPriceDaemon] CATCH:'.red, e);
	}
};

export const getPriceInfo = (contract, symbol) => {
	let price = PRICES_INFO.filter(item => {
		return item.contract === contract && item.trade === symbol;
	});
	if (price.length) { return price[0]; }
	return {};
};

export const getPriceContract = (contract) => {
	let price = PRICES_INFO.filter(item => {
		return item.contract === contract;
	});
	if (price.length) { return price[0]; }
	return {};
};

export const getPrices = () => {
	return PRICES_INFO;
};