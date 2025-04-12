import colors from "colors";
import axios from "axios";
import BigNumber from "bignumber.js";
BigNumber.config({ EXPONENTIAL_AT: [-15, 40] });
import { getPrices } from "./prices.daemon.js";
import { getTypeByType, getTypes } from "./types.daemon.js";
import { api } from "../helpers/index.js";

const rpcs = [
	{ network:'BTC', call: 'onGetMainBalanceBTC', rpc:'https://blockchain.info/rawaddr/' },
	{ network:'TRX', call: 'onGetMainBalanceTRX', rpc:'https://api.trongrid.io/wallet/getaccount' },
	{ network:'TRC10', call: 'onGetMainBalanceTRX', rpc:'https://api.trongrid.io/v1/accounts/' },
	{ network:'TRC20', call: 'onGetTokenBalanceTRX', rpc:'https://apilist.tronscan.org/api/account' },
	{ network:'ETH', call: 'onGetMainBalanceERC', rpc:'https://evocative-soft-wildflower.quiknode.pro/9bff63055556b6d82fb7d097b0081a2404492aec' },
	{ network:'ERC20', call: 'onGetTokenBalanceERC', rpc:'https://evocative-soft-wildflower.quiknode.pro/9bff63055556b6d82fb7d097b0081a2404492aec' },
	{ network:'BEP20', call: 'onGetMainBalanceERC', rpc:'https://bsc-dataseed1.binance.org' },
	{ network:'POL', call: 'onGetMainBalanceERC', rpc:'https://cosmological-misty-choice.matic.quiknode.pro/67ab3db9a63890dc6778e69adad087055e8551d5' },
	{ network:'POL20', call: 'onGetTokenBalanceERC', rpc:'https://cosmological-misty-choice.matic.quiknode.pro/67ab3db9a63890dc6778e69adad087055e8551d5' },
	{ network:'LINEA', call: 'onGetMainBalanceERC', rpc:'https://snowy-boldest-model.linea-mainnet.quiknode.pro/9ab8e5b2c075deb67989cc9469b4e336cd097b27' },
	//{ network:'BASE', call: 'onGetMainBalanceERC', rpc:'https://base-mainnet.infura.io/v3/'+api_key },
	//{ network:'BLAST', call: 'onGetMainBalanceERC', rpc:'https://blast-mainnet.infura.io/v3/'+api_key },
	//{ network:'OPTIMISM', call: 'onGetMainBalanceERC', rpc:'https://optimism-mainnet.infura.io/v3/'+api_key },
	//{ network:'ARBITRUM', call: 'onGetMainBalanceERC', rpc:'https://arbitrum-mainnet.infura.io/v3/'+api_key },
	//{ network:'PALM', call: 'onGetMainBalanceERC', rpc:'https://palm-mainnet.infura.io/v3/'+api_key },
	{ network:'AVAX', call: 'onGetMainBalanceERC', rpc:'https://stylish-quiet-grass.avalanche-mainnet.quiknode.pro/b37897f3b316dfa66caec54e1509815184db3025/ext/bc/C/rpc/' },
	{ network:'CELO', call: 'onGetMainBalanceERC', rpc:'https://snowy-ultra-rain.celo-mainnet.quiknode.pro/df61d3ca0a076441b0b2b681a9c30a85152e092d' },
	//{ network:'SCROLL', call: 'onGetMainBalanceERC', rpc:'https://scroll-mainnet.infura.io/v3/'+api_key },
	{ network:'XRP', call: 'onGetMainBalanceXRP', rpc:'https://api.xrpscan.com/api/v1/account/' },
	{ network:'SOLANA', call: 'onGetMainBalanceSOL', rpc:'https://few-cold-sky.solana-mainnet.quiknode.pro/e9c6cec23fe0fde969cec7f9dc331dcf5054393f' },
	{ network:'SOL', call: 'onGetMainBalanceSOL', rpc:'https://few-cold-sky.solana-mainnet.quiknode.pro/e9c6cec23fe0fde969cec7f9dc331dcf5054393f' },
	{ network:'XLM', call: 'onGetMainBalanceXLM', rpc:'https://proportionate-frequent-moon.stellar-mainnet.quiknode.pro/b8facc2853f0bd5e077ed96c972f6411663b82b1' },
	{ network:'LTC', call: 'onGetMainBalanceLTC', rpc:'https://litecoinspace.org/api/address/' },
	{ network:'XTZ', call: 'onGetMainBalanceXTZ', rpc:'https://api.tzkt.io/v1/accounts/' },
];

const headers = {
	"Content-Type": "application/json",
	"User-Agent": "Mozilla/9.0 (Windows NT 16.0; Win64; x57) AppleWebKit/224.9 (KHTML, like Gecko) Chrome/42.5.77.0 Safari/224.9"
};
const USD_decimal = 4;

let BRIDGES_DATA = [];
/*
{
	network: 'ETHEREUM',
	liquidity: '152.0000 USD',
	hd_wallets: [
		wallet: '0x18erer18er81',
		explorer: 'https://site.com/0x18erer18er81'
	],
	tokens:[
		symbol: 'ETH',
		contract: 'gf.eth',
		main_contract: 'native',
		decimal: 18,
		balance: '15.000 ETH',
		price: '178.0101 USD',
		usd: '41817.0011 USD'
	]
}
*/
let TOKENS_INFO = [];
/*
	contract: '',
	symbol: '',
	precision: 0,
	NETNAME: '',
	TYPE: '',
	balance: 0,
	external_contract: '',
	is_native: true,
	hd_wallets: [], //[{"decimal":8,"wallet":"1EKN3PxcLFa2RR8R5ZQMt7J95txD4un679"}]
	fetch_api: api
*/
let pending = false;
let PendingBalances = {};

export const startBridgesDaemon = async () => {
	try {
		if(pending){ return; }
		pending = true;
		await initBridges();
		console.log('[daemons startBridgesDaemon] LOADED Bridges:'.yellow, TOKENS_INFO.length);
		PendingBalances = {};
		let promises = [];
		for (var i = 0; i < TOKENS_INFO.length; i++) {
			const { contract, symbol, precision, NETNAME, TYPE, external_contract, is_native, hd_wallets, fetch_api } = TOKENS_INFO[i];
			if(typeof PendingBalances[NETNAME]?.[TYPE] == 'object'){
				PendingBalances[NETNAME][TYPE][contract] = 0;
			}else if(typeof PendingBalances[NETNAME] == 'object'){
				PendingBalances[NETNAME][TYPE] = { [contract]: 0 };
			}else{
				PendingBalances[NETNAME] = { [TYPE]: { [contract]: 0 }};
			}
			for (var hw = 0; hw < hd_wallets.length; hw++) {
				if(TYPE == 'XLM'){
					promises.push(onGetMainBalanceXLM(NETNAME, TYPE, contract, hd_wallets[hw], external_contract));
				}else if(TYPE == 'BTC'){
					promises.push(onGetMainBalanceBTC(NETNAME, TYPE, contract, hd_wallets[hw]));
				}else if(TYPE == 'XRP'){
					promises.push(onGetMainBalanceXRP(NETNAME, TYPE, contract, hd_wallets[hw]));
				}else if(TYPE == 'TRX'){
					promises.push(onGetMainBalanceTRX(NETNAME, TYPE, contract, hd_wallets[hw]));
				}else if(TYPE == 'TRC10'){
					promises.push(onGetMainBalanceTRX(NETNAME, TYPE, contract, hd_wallets[hw], external_contract));
				}else if(TYPE == 'TRC20'){
					promises.push(onGetTokenBalanceTRX(NETNAME, TYPE, contract, hd_wallets[hw], external_contract));
				}else if(TYPE == 'SOL'){
					promises.push(onGetMainBalanceSOL(NETNAME, TYPE, contract, hd_wallets[hw], external_contract));
				}else if(TYPE == 'LTC'){
					promises.push(onGetMainBalanceLTC(NETNAME, TYPE, contract, hd_wallets[hw]));
				}else if(TYPE == 'XTZ'){
					promises.push(onGetMainBalanceXTZ(NETNAME, TYPE, contract, hd_wallets[hw]));
				}else if(is_native){
					promises.push(onGetMainBalanceERC(NETNAME, TYPE, contract, hd_wallets[hw]));
				}else if(!is_native && external_contract != ''){
					promises.push(onGetTokenBalanceERC(NETNAME, TYPE, contract, hd_wallets[hw], external_contract));
				}
			}
		}
		let onReady = Promise.all( promises )
		onReady.then(async (result) => {
			console.log('[daemons startBridgesDaemon] UPDATED Bridges:'.green, result);
			console.log('[daemons startBridgesDaemon] Balance Bridges:'.green, PendingBalances)
			for (var i = 0; i < result.length; i++) {
				onUpdateBalances(result[i].NETNAME, result[i].network, result[i].contract);
			}
			PendingBalances = {};
			await updateBridgesData();
			pending = false;
			console.log('[daemons startBridgesDaemon] UPDATE Bridges:'.green, TOKENS_INFO.length);
		});
	} catch (e) {
		console.log('[daemons startBridgesDaemon] CATCH:'.red, e);
	}
};

export const getBridgesInfo = () => {
	return BRIDGES_DATA;
};

let _TOKENS_INFO = [];
let _BRIDGES_DATA = [];
async function initBridges(){
	//make tmp data
	_TOKENS_INFO = [];
	_BRIDGES_DATA = [];
	//load all actual types
	const types = getTypes();
	for (var i = 0; i < types.length; i++) {
		if(types[i].NETNAME != 'GF'){
			let bd = _BRIDGES_DATA.filter(item => {
				return item.network === types[i].NETNAME;
			});
			if(bd.length == 0){
				_BRIDGES_DATA.push({
					network: types[i].NETNAME,
					liquidity: 0,
					hd_wallets: [],
					tokens:[]
				});
			}
		}
	}
	//load all actual prices & contracts
	const prices = getPrices();
	for (var i = 0; i < prices.length; i++) {
		const { contract, price } = prices[i];
		var newBridge = {
			contract,
			symbol: '',
			precision: 0,
			NETNAME: '',
			TYPE: '',
			balance: '',
			price,
			external_contract: '',
			is_native: '',
			hd_wallets: [],
			fetch_api: ''
		}
		//find in exist bridges
		let bridge = TOKENS_INFO.filter(item => {
			return item.contract === contract;
		});
		if(bridge.length == 0){
			//load token config
			let config = await api(`GET`, `chain`, `get_table_rows?code=${contract}&scope=${contract}&table=config&index_position=1&json=true&limit=1`, `{}`, `v1`);
			if(config.rows && config.rows?.length == 1){
				let { account, token } = config.rows[0];
				newBridge.symbol = token.split(',')[1];
				newBridge.precision = parseInt(token.split(',')[0]);
				if(contract == account){
					//load token configext
					let configext = await api(`GET`, `chain`, `get_table_rows?code=${contract}&scope=${contract}&table=configext&index_position=1&json=true&limit=1`, `{}`, `v1`);
					if(configext.rows && configext.rows?.length == 1){
						let { networks } = configext.rows[0];
						for (var ii = 0; ii < networks.length; ii++) {
							//load http explorer
							let { NETNAME, TYPE, ADDRESS } = getTypeByType(networks[ii].TYPE);
							for (var iii = 0; iii < networks[ii].hd_wallets.length; iii++) {
								networks[ii].hd_wallets[iii].explorer = ADDRESS+''+networks[ii].hd_wallets[iii].wallet;
							}
							newBridge.NETNAME = NETNAME;
							newBridge.TYPE = TYPE;
							newBridge.balance = new BigNumber(0).toFixed(newBridge.precision)+' '+newBridge.symbol;
							newBridge.external_contract = networks[ii].contract;
							newBridge.external_contract_link = networks[ii].native && networks[ii].contract == '' ? '' : ADDRESS+''+networks[ii].contract;
							newBridge.is_native = networks[ii].native;
							newBridge.hd_wallets = networks[ii].hd_wallets;
							newBridge.fetch_api = api;
							_TOKENS_INFO.push(newBridge);
						}
					}
				}
			}
		}else{
			//copy item to tmp
			bridge[0].price = price;
			_TOKENS_INFO.push(bridge[0]);
		}
		
	}
	//copy tmp to orig
	TOKENS_INFO = _TOKENS_INFO;
}

async function updateBridgesData(){
	_BRIDGES_DATA.map((bridge, index) => {
		let tokens = TOKENS_INFO.filter(item => {
			return item.NETNAME === bridge.network;
		});
		var bridge_usd = 0;
		for (var i = 0; i < tokens.length; i++) {
			var token_usd = new BigNumber(tokens[i].balance.split(' ')[0]).multipliedBy(tokens[i].price.split(' ')[0]).toFixed(USD_decimal);
			var main_contract = tokens[i].is_native && tokens[i].external_contract == '' ? 'native' : tokens[i].external_contract;
			bridge.tokens.push({
				symbol: tokens[i].symbol,
				contract: tokens[i].contract,
				main_contract: main_contract,
				main_contract_link: tokens[i].external_contract_link,
				decimal: tokens[i].precision,
				balance: tokens[i].balance,
				price: tokens[i].price,
				usd: token_usd+' USD'
			});
			bridge_usd = new BigNumber(bridge_usd).plus(token_usd);
			for (var ii = 0; ii < tokens[i].hd_wallets.length; ii++) {
				let hd_wallets = bridge.hd_wallets.filter(wallet => {
					return wallet.wallet === tokens[i].hd_wallets.wallet;
				});
				if(hd_wallets.length == 0){
					bridge.hd_wallets.push(tokens[i].hd_wallets[ii]);
				}
			}
		}
		bridge.liquidity = new BigNumber(bridge_usd).toFixed(USD_decimal)+' USD';
		return bridge
	});
	BRIDGES_DATA = _BRIDGES_DATA;
}

async function onGetMainBalanceXTZ(NETNAME, network, contract, hd_wallet){
	let rpc = rpcs.filter(item => {
		return item.network === network;
	});
	if (rpc.length > 0) { rpc = rpc[0]; }
	else{ return { NETNAME, network, contract }; }
	try {
		const res = await axios.get(rpc.rpc + hd_wallet.wallet +'/balance', {
			headers,
		}).catch((error) => {
			console.log('[daemons startBridgesDaemon] onGetMainBalanceXTZ ['+network+']', error.code, error?.response?.data);
			return {error: error.code };
		});
		if(res.data){
			let balance = new BigNumber(int_to_balance(res.data, hd_wallet.decimal)).toFixed(hd_wallet.decimal);
			PendingBalances[NETNAME][network][contract] = new BigNumber(balance).plus(PendingBalances[NETNAME][network][contract]);
		}
	}catch(e){
		console.log('[daemons startBridgesDaemon] onGetMainBalanceXTZ  ['+network+']***********', e);
	}
	return { NETNAME, network, contract };
}

async function onGetMainBalanceLTC(NETNAME, network, contract, hd_wallet){
	let rpc = rpcs.filter(item => {
		return item.network === network;
	});
	if (rpc.length > 0) { rpc = rpc[0]; }
	else{ return { NETNAME, network, contract }; }
	try {
		const res = await axios.get(rpc.rpc + hd_wallet.wallet, {
			headers,
		}).catch((error) => {
			console.log('[daemons startBridgesDaemon] onGetMainBalanceLTC ['+network+']', error.code, error?.response?.data);
			return {error: error.code };
		});
		if(res.data?.chain_stats){
			const { address, chain_stats } = res.data;
			if(hd_wallet.wallet == address){
				let funded = new BigNumber(int_to_balance(chain_stats.funded_txo_sum, hd_wallet.decimal));
				let spent = new BigNumber(int_to_balance(chain_stats.spent_txo_sum, hd_wallet.decimal));
				let balance = new BigNumber(funded - spent).toFixed(hd_wallet.decimal);
				PendingBalances[NETNAME][network][contract] = new BigNumber(balance).plus(PendingBalances[NETNAME][network][contract]);
			}
		}
	}catch(e){
		console.log('[daemons startBridgesDaemon] onGetMainBalanceLTC  ['+network+']***********', e);
	}
	return { NETNAME, network, contract };
}

async function onGetMainBalanceXLM(NETNAME, network, contract, hd_wallet, token){
	let rpc = rpcs.filter(item => {
		return item.network === network;
	});
	if (rpc.length > 0) { rpc = rpc[0]; }
	else{ return { NETNAME, network, contract }; }
	try {
		const res = await axios.get(rpc.rpc + '/accounts/' + hd_wallet.wallet, {
			headers,
		}).catch((error) => {
			console.log('[daemons startBridgesDaemon] onGetMainBalanceXLM ['+network+']', error.code, error?.response?.data);
			return {error: error.code };
		});
		if(res.data?.balances){
			const { balances } = res.data;
			let balance = 0;
			for (var i = 0; i < balances.length; i++){
				if(balances[i].asset_type == 'native'){
					balance = balances[i].balance;
					break;
				}
			}
			PendingBalances[NETNAME][network][contract] = new BigNumber(balance).plus(PendingBalances[NETNAME][network][contract]);
		};
	}catch(e){
		console.log('[daemons startBridgesDaemon] onGetMainBalanceXLM  ['+network+']***********', e);
	}
	return { NETNAME, network, contract };
}

async function onGetMainBalanceBTC(NETNAME, network, contract, hd_wallet){
	let rpc = rpcs.filter(item => {
		return item.network === network;
	});
	if (rpc.length > 0) { rpc = rpc[0]; }
	else{ return { NETNAME, network, contract }; }
	try {
		const res = await axios.get(rpc.rpc + hd_wallet.wallet, {
			headers,
		}).catch((error) => {
			console.log('[daemons startBridgesDaemon] onGetMainBalanceBTC ['+network+']', error.code, error?.response?.data);
			return {error: error.code };
		});
		if(res.data?.final_balance){
			const { address, final_balance } = res.data;
			if(hd_wallet.wallet == address){
				PendingBalances[NETNAME][network][contract] = new BigNumber(int_to_balance(final_balance, hd_wallet.decimal)).plus(PendingBalances[NETNAME][network][contract]);
			}
		};
	}catch(e){
		console.log('[daemons startBridgesDaemon] onGetMainBalanceBTC  ['+network+']***********', e);
	}
	return { NETNAME, network, contract };
}

async function onGetMainBalanceXRP(NETNAME, network, contract, hd_wallet){
	let rpc = rpcs.filter(item => {
		return item.network === network;
	});
	if (rpc.length > 0) { rpc = rpc[0]; }
	else{ return { NETNAME, network, contract }; }
	try {
		const res = await axios.get(rpc.rpc + hd_wallet.wallet, {
			headers,
		}).catch((error) => {
			console.log('[daemons startBridgesDaemon] onGetMainBalanceXRP ['+network+']', error.code, error?.response?.data);
			return {error: error.code };
		});
		if(res.data){
			const { Account, xrpBalance, Balance } = res.data;
			if(hd_wallet.wallet == Account){
				PendingBalances[NETNAME][network][contract] = new BigNumber(int_to_balance(Balance, hd_wallet.decimal)).plus(PendingBalances[NETNAME][network][contract]);
			}
		};
	}catch(e){
		console.log('[daemons startBridgesDaemon] onGetMainBalanceXRP  ['+network+']***********', e);
	}
	return { NETNAME, network, contract };
}

async function onGetMainBalanceTRX(NETNAME, network, contract, hd_wallet, token){
	let rpc = rpcs.filter(item => {
		return item.network === network;
	});
	if (rpc.length > 0) { rpc = rpc[0]; }
	else{ return { NETNAME, network, contract }; }
	try {
		const req = { address : hd_wallet.wallet, visible : true }
		const res = await axios.post(rpc.rpc, req, {
			headers,
		}).catch((error) => {
			console.log('[daemons startBridgesDaemon] onGetMainBalanceTRX ['+network+']', error.code, error?.response?.data);
			return {error: error.code };
		});
		if(res.data){
			const { address, balance, assetV2 } = res.data;
			if(hd_wallet.wallet == address){
				if(token){
					let asset = assetV2.filter(item => {
						return item.key.toString() === token.toString();
					});
					if (asset.length === 1) {
						PendingBalances[NETNAME][network][contract] = new BigNumber(int_to_balance(asset[0].value, hd_wallet.decimal)).plus(PendingBalances[NETNAME][network][contract]);
					}
				}else{
					PendingBalances[NETNAME][network][contract] = new BigNumber(int_to_balance(balance, hd_wallet.decimal)).plus(PendingBalances[NETNAME][network][contract]);
				}
			}
		};
	}catch(e){
		console.log('[daemons startBridgesDaemon] onGetMainBalanceTRX  ['+network+']***********', e);
	}
	return { NETNAME, network, contract };
}

async function onGetTokenBalanceTRX(NETNAME, network, contract, hd_wallet, token){
	let rpc = rpcs.filter(item => {
		return item.network === network;
	});
	if (rpc.length > 0) { rpc = rpc[0]; }
	else{ return { NETNAME, network, contract }; }
	try {
		const req = { address : hd_wallet.wallet }
		const res = await axios.post('https://apilist.tronscan.org/api/account', req, {
			headers,
		}).catch((error) => {
			console.log('[daemons startBridgesDaemon] onGetTokenBalanceTRX ['+network+']', error.code, error?.response?.data);
			return {error: error.code };
		});
		if(res.data){
			const { address, trc20token_balances } = res.data;
			if(hd_wallet.wallet == address){
				let asset = trc20token_balances.filter(item => {
					return item.tokenId === token;
				});
				if (asset.length === 1) {
					PendingBalances[NETNAME][network][contract] = new BigNumber(int_to_balance(asset[0].balance, hd_wallet.decimal)).plus(PendingBalances[NETNAME][network][contract]);
				}
			}
		};
	}catch(e){
		console.log('[daemons startBridgesDaemon] onGetTokenBalanceTRX  ['+network+']***********', e);
	}
	return { NETNAME, network, contract };
}

async function onGetMainBalanceSOL(NETNAME, network, contract, hd_wallet, token){
	let rpc = rpcs.filter(item => {
		return item.network === network;
	});
	if (rpc.length > 0) { rpc = rpc[0]; }
	else{ return { NETNAME, network, contract }; }
	try {
		const req = { jsonrpc: '2.0', id:1, method: 'getBalance', params : [ hd_wallet.wallet ] }
		const res = await axios.post(rpc.rpc, req, {
			headers,
		}).catch((error) => {
			console.log('[daemons startBridgesDaemon] onGetMainBalanceSOL ['+network+']', error.code, error?.response?.data);
			return {error: error.code };
		});
		if(res.data?.result){
			const { result: { value } } = res.data;
			PendingBalances[NETNAME][network][contract] = new BigNumber(int_to_balance(value, hd_wallet.decimal)).plus(PendingBalances[NETNAME][network][contract]);
		};
	}catch(e){
		console.log('[daemons startBridgesDaemon] onGetMainBalanceSOL  ['+network+']***********', e);
	}
	return { NETNAME, network, contract };
}

async function onGetMainBalanceERC(NETNAME, network, contract, hd_wallet){
	let rpc = rpcs.filter(item => {
		return item.network === network;
	});
	if (rpc.length > 0) { rpc = rpc[0]; }
	else{ return { NETNAME, network, contract }; }
	try {
		const req = { jsonrpc:'2.0', method:'eth_getBalance', params:[ hd_wallet.wallet, 'latest' ], id:1 };
		const res = await axios.post(rpc.rpc, req, {
			headers,
		}).catch((error) => {
			console.log('[daemons startBridgesDaemon] onGetMainBalanceERC ['+network+']', error.code, error?.response?.data);
			return {error: error.code };
		});
		if(res.data){
			const { result } = res.data;
			PendingBalances[NETNAME][network][contract] = new BigNumber(int_to_balance(new BigNumber(result), hd_wallet.decimal)).plus(PendingBalances[NETNAME][network][contract]);
		};
	}catch(e){
		console.log('[daemons startBridgesDaemon] onGetMainBalanceERC  ['+network+']***********', e);
	}
	return { NETNAME, network, contract };
}

async function onGetTokenBalanceERC(NETNAME, network, contract, hd_wallet, token){
	let rpc = rpcs.filter(item => {
		return item.network === network;
	});
	if (rpc.length > 0) { rpc = rpc[0]; }
	else{ return { NETNAME, network, contract }; }
	try {
		const req = { jsonrpc:'2.0', method:'eth_call', params:[ { to:token, data:'0x70a08231000000000000000000000000'+hd_wallet.wallet.replace('0x','') }, 'latest' ], id:1 };
		const res = await axios.post(rpc.rpc, req, {
			headers,
		}).catch((error) => {
			console.log('[daemons startBridgesDaemon] onGetTokenBalanceERC ['+network+']', error.code, error?.response?.data);
			return {error: error.code };
		});
		if(res.data){
			const { result } = res.data;
			PendingBalances[NETNAME][network][contract] = new BigNumber(int_to_balance(new BigNumber(result), hd_wallet.decimal)).plus(PendingBalances[NETNAME][network][contract]);
		};
	}catch(e){
		console.log('[daemons startBridgesDaemon] onGetTokenBalanceERC ['+network+'] ***********', e);
	}
	return { NETNAME, network, contract };
}

function onUpdateBalances(NETNAME, network, contract){
	TOKENS_INFO.map((item, index) => {
		if(item.NETNAME === NETNAME && item.TYPE === network && item.contract === contract){
			TOKENS_INFO[index].balance = new BigNumber(PendingBalances[NETNAME][network][contract]).toFixed(item.precision)+' '+item.symbol;
			PendingBalances[NETNAME][network][contract] = 0;
		}
		return item
	})
}

function int_to_balance( value, size ){
	value = value.toString();
	var empty = '0.000000000000000000';
	if( value.length <= size ){
		value = empty.substring(0,size - (value.length-2)) + value;
	}else{
		value = value.substring(0, (value.length) - size) + '.' + value.substring((value.length) - size,(value.length));
	}
	return new BigNumber( value ).toFixed(size);
}