import colors from "colors";
import moment from "moment";

import { LoadMarketPriceMain, LoadMarketPricePancake } from "../helpers/index.js";

let LAST_MARKET_TIME = 0;
let MARKET = {
	price: 0,
	volume: 0,
	change: 0,
	price_data: [],
	price_scale: {
		"y": {
			min: 0,
			max: 1000000
		}
	}
};

const scale = (arr) => {
	var max = 0;
	var min = 10000000000000000000;
	arr.forEach(function (item, i, arr) {
		if (max < item.y) { max = item.y; }
		if (min > item.y) { min = item.y; }
	});
	return {
		"y": {
			min: min,
			max: max
		}
	};
};

export const startMarketUpdate = async () => {
	try {
		const info = await LoadMarketPriceMain();
		/*LoadMarketPricePancake
		{"updated_at":1652873431272,"data":{"name":"GFL globalforce.io","symbol":"GFL","price":"0.0002119691529016175142788085537344","price_BNB":"0.000000689092136469116432156946932492"}}
		*/
		/*LoadMarketPriceMain
		{"rows":[{"contract":"eosio.token","trade":"GFL","decimal":4,"price":"0.0001 USDT","last_update":1655132061}],"more":false}
		*/
		let price = 0; let median = 0;
		for (var i = 0; i < info.rows.length; i++) {
			if(info.rows[i].contract == 'gf.usdt' || info.rows[i].contract == 'gf.usdc'){
				price = parseFloat(price) + parseFloat(info.rows[i].price.split(' ')[0]);
				median++;
			}
		}
		if(median > 0){
			price = parseFloat(1 / (price / median )).toFixed(4);
		}else{
			price = parseFloat(info.rows[0].price.split(' ')[0]).toFixed(4);
		}
		MARKET.price = price;
		MARKET.volume = 0;
		MARKET.change = 0;
		var NOW_TIME = parseFloat(info.rows[0].last_update).toFixed(0);
		try {
			if ((LAST_MARKET_TIME + 62) < NOW_TIME) {
				if (MARKET.price_data[MARKET.price_data.length].y != info.result.last) {
					MARKET.price_data.push({
						x: moment(new Date(NOW_TIME * 1000)).format('YYYY/MM/DD HH:mm:ss'),
						y: info.result.last
					});
					LAST_MARKET_TIME = NOW_TIME;
				}
			}
		} catch (e) {
			MARKET.price_data.push({
				x: moment(new Date(NOW_TIME * 1000)).format('YYYY/MM/DD HH:mm:ss'),
				y: MARKET.price//info.result.last
			});
			LAST_MARKET_TIME = NOW_TIME;
		}
		if (MARKET.price_data.length > 50) {
			MARKET.price_data = MARKET.price_data.slice((MARKET.price_data.length - 50), MARKET.price_data.length);
		}
		MARKET.price_scale = {
			"y": {
				min: 0,
				max: 10
			}
		};
	} catch (e) {
		console.log('[daemons startMarketUpdate] CATCH:'.red, e.message);
	}
};

export const getMarket = () => {
	return MARKET;
};