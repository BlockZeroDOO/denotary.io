import colors from "colors";
import BigNumber from "bignumber.js";
import { getInfo } from "./daemons/index.js";
import { getResourcesCost } from "./daemons/resources.daemon.js";
import { getPriceInfo, getPriceContract } from "./daemons/prices.daemon.js";
import { getProducerAccount } from "./daemons/producers.daemon.js";
import { getTypeByType } from "./daemons/types.daemon.js";
import { getBridgesInfo } from "./daemons/bridges.daemon.js";
import { api, getNfts, getProducerJson } from "./helpers/index.js";

export const getTokens = async (account) => {
    try {
        var tokens = await api(`GET`, `state`, `get_tokens?account=${account}`, `{}`, `v2`);
		if(tokens.error){ return token; }
		if(tokens.tokens){
			tokens.tokens.forEach((token) => {
				token.swap_token = false;
				token.amount = new BigNumber(token.amount).toFixed(token.precision)+' '+token.symbol;
				var tok = getPriceInfo(token.contract, token.symbol);
				if(!tok.contract){
					token.usdt = '0 USDT';
					return token;
				}
				if(tok.contract){ token.swap_token = true; }
				token.usdt = new BigNumber( new BigNumber(token.amount) * new BigNumber(tok.price.split(' ')[0]) ).toFixed(token.precision)+' USDT';
				return token;
			});
		}
		return tokens;
    } catch (e) {
        console.log('[action.js getTokens] CATCH:', e.message);
		return {error:true, code:1001, message:'request failed'};
    }
};

export const getBlock = async (id) => {
    try {
        return await api(`POST`, `chain`, `get_block`, `{"block_num_or_id":"${id}"}`);
    } catch (e) {
        console.log('[action.js getBlock] CATCH:'.red, e.message);
		return {error:true, code:1001, message:'request failed'};
    }
};

export const getTransaction = async (id) => {
    try {
        return await api(`GET`, `history`, `get_transaction?id=${id}`, `{}`, `v2`);
    } catch (e) {
        console.log('[action.js getTransaction] CATCH:'.red, e.message);
		return {error:true, code:1001, message:'request failed'};
    }
};

/*
выдать все транзакции
http://127.0.0.1:14701/api/getActions/gf.dex

выдать все транзакции с пагинацией
http://127.0.0.1:14701/api/getActions/gf.dex?limit=10?skip=5

выдать все транзакции акаунта с участием eosio.token
http://127.0.0.1:14701/api/getActions/gf.dex?limit=10?skip=5&filter=eosio.token:*

выдать все транзакции акаунта с экшеном transfer
http://127.0.0.1:14701/api/getActions/gf.dex?limit=10?skip=5&filter=*:transfer

выдать все транзакции акаунта с участием eosio.token и экшеном transfer
http://127.0.0.1:14701/api/getActions/gf.dex?limit=10?skip=5&filter=eosio.token:transfer

//выдать все транзакции blockchain from <=> to by Date and account gf.usdt
//http://127.0.0.1:14701/api/getActions/gf.usdt?limit=10?skip=5&filter=*&after=2025-04-02T07:14:55&before=2025-04-02T21:43:00

//выдать все транзакции blockchain from <=> to by Date and account gf.usdt
//https://history.globalforce.io/v2/history/get_actions?limit=5&skip=0&account=gf.usdt&sort=desc&after=2025-04-02T07:14:55&before=2025-04-02T21:43:00
*/
export const getActions = async (req) => {
	try {
		var data = {
			sort: 'desc',//asc->old->new desc->new->old
			limit: 20,
			skip: 0,
			noBinary: false
		}
		const { account } = req.params;
		const { limit, skip, filter, after, before } = req.query;
		if(account !== '*'){ data.account = account; }
		if(typeof limit === 'string' || typeof limit === 'number'){ data.limit = Number(limit); }
		if(typeof skip === 'string' || typeof skip === 'number'){ data.skip = Number(skip); }
		if(typeof filter === 'string' && filter !== '*'){ data.filter = filter; }
		//if(req.sort === 'asc' || req.sort === 'desc'){ data.sort = req.sort; }
		if(typeof after === 'string'){ data.after = after; }
		if(typeof before === 'string'){ data.before = before; }
		if(data.limit < 0){ data.limit = 20; }
		var query = new URLSearchParams(data).toString();
		var trxs = await api('GET', 'history', 'get_actions?'+query, {}, 'v2');
		if(trxs?.actions?.length){
			trxs.actions.forEach((action) => {
				try{
					if(action.act.name == 'swapped' && getPriceContract(action.act.account).contract){
						var main = getTypeByType('GF');
						var swap = getTypeByType(action.act.data.network);
						if(main.TYPE && swap.TYPE == action.act.data.network){
							if(action.act.data.swapout != ''){
									action.act.data.from = main.ADDRESS + action.act.data.from;
								action.act.data.to = swap.ADDRESS + action.act.data.to;
								action.act.data.swapout = main.EXPLORER + action.act.data.swapout;
								action.act.data.trxid = swap.EXPLORER + action.act.data.trxid;
							}else{
								action.act.data.from = swap.ADDRESS + action.act.data.from;
								action.act.data.trxid = swap.EXPLORER + action.act.data.trxid;
							}
						}
					}
					if(action.act.name == 'swapout' && getPriceContract(action.act.account).contract){
						var main = getTypeByType('GF');
						var swap = getTypeByType(action.act.data.network);
						if(main.TYPE && swap.TYPE == action.act.data.network){
							action.act.data.from = main.ADDRESS + action.act.data.from;
							action.act.data.to = swap.ADDRESS + action.act.data.to;
						}
					}
					if(action.act.name == 'swapin' && getPriceContract(action.act.account).contract){
						var main = getTypeByType('GF');
						var swap = getTypeByType(action.act.data.network);
						if(main.TYPE && swap.TYPE == action.act.data.network){
							action.act.data.from = swap.ADDRESS + action.act.data.from;
							action.act.data.to = main.ADDRESS + action.act.data.to;
							action.act.data.trxid = swap.EXPLORER + action.act.data.trxid;
						}
					}
					if(action.act.name == 'setcode'){
						action.act.data.code = action.act.data.code.slice(0, 32);
					}
				}catch(e){}
				return action;
			});
		}
		return trxs;
	} catch (e) {
		console.log('[action.js getActions] CATCH:'.red, e.message);
		return {error:true, code:1001, message:'request failed'};
	}
};

export const getTable = async (code, table, scope, index_position = 1, key_type = 'i64', upper_bound, lower_bound, limit) => {
	try {
		if(typeof key_type !== 'string'){ key_type = 'i64'; }
		if(index_position == 1){ key_type = 'i64'; }
		if(upper_bound == ''){ upper_bound = null; }
		if(lower_bound == ''){ lower_bound = null; }
		var data = {
			code: code,
			table: table,
			scope: scope,
			index_position: index_position,
			key_type: key_type,
			upper_bound: upper_bound,
			lower_bound: lower_bound,
			limit: limit,
			json: true
		}
		return await api('POST', 'chain', 'get_table_rows', data);
	} catch (e) {
		console.log('[action.js getTable] CATCH:'.red, e.message);
		return {error:true, code:1001, message:'request failed'};
	}
};

export const getContract = async (account_name) => {
	try{
		let contract = await api(`GET`, `chain`, `get_abi?account_name=${account_name}`, `{}`, `v1`);
		if (contract.abi) {
			return {
				actions: contract.abi.actions,
				structs: contract.abi.structs,
				tables: contract.abi.tables,
				types: contract.abi.types
			};
		}
		return {};
	} catch (e) {
		console.log('[action.js getContract] CATCH:'.red, e.message);
		return {error:true, code:1001, message:'request failed'};
	}
};

export const getAccountByPubkey = async (public_key, limit, skip) => {
    try {
        return await api(`GET`, `state`, `get_key_accounts?limit=${limit}&skip=${skip}&public_key=${public_key}&details=false`, `{}`, `v2`);
    } catch (e) {
        console.log('[action.js getAccountByPubkey] CATCH:'.red, e.message);
		return {error:true, code:1001, message:'request failed'};
    }
};

function formatBytes(bytes, decimals = 2) {
    if (!+bytes) return '0 Bytes'
    const k = 1024
    const dm = decimals < 0 ? 0 : decimals
    const sizes = ['Bytes', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB', 'ZiB', 'YiB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`
}

function formatTime(us) {
	var microseconds = us;								//us
	var milliseconds = (us / 1000).toFixed(2);				//ms
	var seconds = ((us / 1000) / 1000 % 60).toFixed(2);		//s
	var minutes = (((us / 1000) / (1000 * 60)) % 60).toFixed(2);		//m
	var hours = (((us / 1000) / (1000 * 60 * 60)) % 24).toFixed(2);	//h
	return hours > 0 ? hours+' h' : (
		parseInt(minutes) > 2 ? minutes+' m' : (
			parseInt(seconds) > 2 ? seconds+' s' : (
				parseInt(milliseconds) > 2 ? milliseconds+' ms' : microseconds+' us'
			)
		)
	);
}

/*
http://127.0.0.1:14701/api/getAccount/eosio
*/
export const getAccount = async (id) => {
    try {
        const chainInfo = getInfo();
        const market = chainInfo.market;
        let accountInfo = { swap_token: false };
        const account = await api(`POST`, `chain`, `get_account`, `{"account_name":"${id}"}`);
		if(account.error){ return account; }
        accountInfo.account = account;
        const balanceInfo = await api(`POST`, `chain`, `get_currency_balance`, `{"code":"${process.env.REACT_APP_SYSTEM_TOKEN_ACCOUNT}", "symbol":"${process.env.REACT_APP_SYSTEM_TOKEN_NAME}", "account":"${id}"}`);
        var stkdata = {
			code: process.env.REACT_APP_SYSTEM_TOKEN_ACCOUNT,
			scope: process.env.REACT_APP_SYSTEM_TOKEN_ACCOUNT,
			table: 'stake',
			index_position: 1,
			upper_bound: accountInfo.account.account_name,
			lower_bound: accountInfo.account.account_name,
			limit: 1,
			json: true
		}
		let stake = await api('POST', 'chain', 'get_table_rows', stkdata);
        stake = stake.rows ? ( stake.rows.length > 0 ? stake.rows[0] : {} ) : {};
        accountInfo.balance = calcBalance(accountInfo.account, balanceInfo, stake);
        accountInfo.balance.total_usd_value = parseFloat(parseFloat(accountInfo.balance.total_balance) * parseFloat(market.price)).toFixed(4)+' USDT';
		const bp = getProducerAccount(accountInfo.account.account_name);
		if(bp.producer){
			accountInfo.producer = bp;
			const bpdata = await getProducerJson(accountInfo.producer.url);
			if(!bpdata.error){
				accountInfo.producer.bp = bpdata;
			}
		}
        let address = await api(`GET`, `chain`, `get_table_rows?code=gf.address&scope=${accountInfo.account.account_name}&table=address&index_position=1&json=true&limit=1`, `{}`, `v1`);
        accountInfo.address = address.rows ? ( address.rows.length > 0 ? address.rows[0] : {} ) : {};
        accountInfo.contract = {};
        let contract = await api(`GET`, `chain`, `get_abi?account_name=${accountInfo.account.account_name}`, `{}`, `v1`);
        if (contract.abi) {
            accountInfo.contract = {
                actions: contract.abi.actions,
                structs: contract.abi.structs,
                tables: contract.abi.tables,
                types: contract.abi.types
            };
        }
		let price = getPriceContract(accountInfo.account.account_name);
		if(price && price.contract == accountInfo.account.account_name){
			accountInfo.swap_token = true;
		}
		accountInfo.balance.total_balance = accountInfo.balance.total_balance+' '+process.env.REACT_APP_SYSTEM_TOKEN_NAME;
		const res_cost = getResourcesCost();
		accountInfo.resource_cost = res_cost;
		accountInfo.resource_free = { ram: -1, cpu: -1, net: -1 };
		if(account.billed_resources !== null){
			var ram = account.billed_resources.ram - account.use_ram;
			accountInfo.resource_free.ram = ram > 0 ? ram : 0;
			var cpu = account.billed_resources.cpu - account.use_cpu;
			accountInfo.resource_free.cpu = cpu > 0 ? cpu : 0;
			var net = account.billed_resources.net - account.use_net;
			accountInfo.resource_free.net = net > 0 ? net : 0;
			
			accountInfo.resource_free.ram = formatBytes(accountInfo.resource_free.ram, 4);
			accountInfo.resource_free.cpu = formatTime(accountInfo.resource_free.cpu);
			accountInfo.resource_free.net = formatBytes(accountInfo.resource_free.net, 4);
			
			accountInfo.account.billed_resources.ram = formatBytes(accountInfo.account.billed_resources.ram, 4);
			accountInfo.account.billed_resources.cpu = formatTime(accountInfo.account.billed_resources.cpu);
			accountInfo.account.billed_resources.net = formatBytes(accountInfo.account.billed_resources.net, 4);
		}else{
			accountInfo.account.billed_resources = { ram: -1, cpu: -1, net: -1 };
		}
		accountInfo.account.use_ram = formatBytes(accountInfo.account.use_ram, 4);
		accountInfo.account.use_cpu = formatTime(accountInfo.account.use_cpu);
		accountInfo.account.use_net = formatBytes(accountInfo.account.use_net, 4);
		
        return accountInfo;
    } catch (e) {
        console.log('[actions.js getAccount] CATCH:'.red, e);
		return {error:true, code:1001, message:'request failed'};
    }
};

/*
http://127.0.0.1:14701/api/getStake/eosio
*/
export const getStake = async (id) => {
    try {
        var stake = { staked: 0 };
        var req = {
			code: process.env.REACT_APP_SYSTEM_TOKEN_ACCOUNT,
			scope: process.env.REACT_APP_SYSTEM_TOKEN_ACCOUNT,
			table: 'stake',
			index_position: 1,
			upper_bound: id,
			lower_bound: id,
			limit: 1,
			json: true
		}
		let data = await api('POST', 'chain', 'get_table_rows', req);
        data = data.rows ? ( data.rows.length > 0 ? data.rows[0] : {} ) : {};
        if( data.staked ){
            stake.staked = Number(data.staked.split(` `)[0]);
        }
        return stake;
    } catch (e) {
        console.log('[actions.js getStake] CATCH:'.red, e);
		return {error:true, code:1001, message:'request failed'};
    }
};

/*
http://127.0.0.1:14701/api/getToken/eosio.token/GFT
*/
export const getToken = async (name, symbol) => {
    try {
        let tokenInfo = {};
        tokenInfo.token_contract = name;
        tokenInfo.token_symbol = symbol;
		tokenInfo.chart_issued = 0;
		tokenInfo.swap_token = false;
        let account = await api(`POST`, `chain`, `get_account`, `{"account_name":"${name}"}`);
		if(account.error){ return account; }
		tokenInfo.account = {
			name: name,
			created_time: '',
			permissions: [],
			balance: '0.0000 '+symbol,
			usdt: '0.0000 USDT'
			
		};
        tokenInfo.account.created_time = account.created;
        tokenInfo.account.permissions = account.permissions;
		let stat = await api(`GET`, `chain`, `get_table_rows?code=${tokenInfo.token_contract}&scope=${tokenInfo.token_symbol}&table=stat&index_position=1&json=true&limit=1`, `{}`, `v1`);
		if(stat.rows && stat.rows.length == 0){ return {error:true, code:1002, message:'token not find'}; }
        tokenInfo.stat = stat.rows ? ( stat.rows.length > 0 ? stat.rows[0] : {} ) : {};
		let holders = await api(`GET`, `topholders`, `${name}/${symbol}/100`, `{}`, `api`);
        tokenInfo.holders = holders ? holders : [];
		let tokens = await api(`GET`, `state`, `get_tokens?account=${name}`, `{}`, `v2`);
        tokenInfo.tokens = tokens.tokens ? tokens.tokens : [];
		tokenInfo.tokens.forEach((token) => {
			token.swap_token = false;
			var tok = getPriceInfo(token.contract, token.symbol);
			if(!tok.contract){ return token; }
			token.swap_token = true;
			token.usdt = new BigNumber(token.amount * new BigNumber(tok.price.split(' ')[0]) ).toFixed(token.precision)+' USDT';
			token.amount = new BigNumber(token.amount).toFixed(token.precision)+' '+token.symbol;
			if (token.symbol.indexOf(process.env.REACT_APP_SYSTEM_TOKEN_NAME) !== -1) {
                tokenInfo.account.balance = token.amount;
				tokenInfo.account.usdt = token.usdt;
            }
			return token
        });
		let stake = await api(`GET`, `chain`, `get_table_rows?code=${tokenInfo.token_contract}&scope=${tokenInfo.token_contract}&table=stake&index_position=1&json=true&limit=100`, `{}`, `v1`);
        tokenInfo.stake = stake.rows ? ( stake.rows.length > 0 ? stake.rows : [] ) : [];
		tokenInfo.price = getPriceInfo(tokenInfo.token_contract, tokenInfo.token_symbol);
		var chart_issued = 0;
		if(tokenInfo.price.contract){
			tokenInfo.swap_token = true;
			let config = await api(`GET`, `chain`, `get_table_rows?code=${tokenInfo.token_contract}&scope=${tokenInfo.token_contract}&table=config&index_position=1&json=true&limit=1`, `{}`, `v1`);
			tokenInfo.swap_config = config.rows ? ( config.rows.length > 0 ? config.rows[0] : {} ) : {};
			let liquidity = await api(`GET`, `chain`, `get_table_rows?code=${tokenInfo.token_contract}&scope=${tokenInfo.token_contract}&table=balances&index_position=1&json=true&limit=1`, `{}`, `v1`);
			var swap_liquidity = liquidity.rows ? ( liquidity.rows.length > 0 ? liquidity.rows[0] : {} ) : {};
			swap_liquidity = swap_liquidity.networks ? swap_liquidity.networks : [];
			if(tokenInfo.swap_config.networks){
				tokenInfo.swap_config.networks.forEach((network) => {
					var precision = Number(tokenInfo.swap_config.token.split(',')[0]);
					var symbol = tokenInfo.swap_config.token.split(',')[1];
					network.transfer = decimal(network.transfer, 4)+' '+process.env.REACT_APP_SYSTEM_TOKEN_NAME;
					network.swapout = decimal(network.swapout, 4)+' '+process.env.REACT_APP_SYSTEM_TOKEN_NAME;
					const liquid = swap_liquidity.find(x => x.network === network.network);
					if(liquid){
						network.available = liquid.available;
						network.min_swapin = liquid.min_swapin;
						chart_issued = new BigNumber(liquid.available.split(' ')[0]).plus(chart_issued);
					}else{
						network.available = decimal(0, precision)+' '+symbol;
						network.min_swapin = decimal(0, precision)+' '+symbol;
					}
					return network
				});
			}
		}else{
			if(tokenInfo.stat.supply){
				chart_issued = tokenInfo.stat.supply.split(' ')[0];
			}
		}
		if(name == process.env.REACT_APP_SYSTEM_TOKEN_ACCOUNT && symbol == process.env.REACT_APP_SYSTEM_TOKEN_NAME && tokenInfo.stat.supply){
			chart_issued = new BigNumber(tokenInfo.stat.supply.split(' ')[0]);
		}
		tokenInfo.chart_issued = chart_issued;
        let rates = await api(`GET`, `chain`, `get_table_rows?code=gf.price&scope=gf.price&table=rates&index_position=1&json=true&limit=1&lower_bound=${tokenInfo.token_contract}&upper_bound=${tokenInfo.token_contract}`, `{}`, `v1`);
        tokenInfo.rates = rates.rows ? ( rates.rows.length > 0 ? rates.rows[0].rate : [] ) : [];
        return tokenInfo;
    } catch (e) {
        console.log('[actions.js getToken] CATCH:'.red, e);
		return {error:true, code:1001, message:'request failed'};
    }
};

export const getNft = async (req) => {
	try {
		return await getNfts( getPriceInfo, req);
	} catch (e) {
		console.log('[action.js getNft] CATCH:'.red, e.message);
		return {error:true, code:1001, message:'request failed'};
	}
};

//http://127.0.0.1:14701/api/getPrice/eosio.token/GFT
export const getPrice = async (contract, symbol) => {
    try {		
        return getPriceInfo(contract, symbol);
    } catch (e) {
        console.log('[actions.js getPrice] CATCH:'.red, e.message);
		return {error:true, code:1001, message:'request failed'};
    }
};

//http://127.0.0.1:14701/api/getBridges
export const getBridges = async () => {
    try {		
        return getBridgesInfo();
    } catch (e) {
        console.log('[actions.js getBridges] CATCH:'.red, e.message);
		return {error:true, code:1001, message:'request failed'};
    }
};

const decimal = (value, decimals) => {
	var precision = '1';
	for(var i = 0; i < decimals; i++){
		precision += '0'
	}
	return new BigNumber( value / Number(precision) ).toFixed(decimals)
};

const round = (value, decimals) => {
    return Number(Math.round(value + `e` + decimals) + `e-` + decimals);
};

const calcBalance = (account, balance, stake) => {
    let accInfo = {
        staked: 0,
        unstaked: 0,
        unstaking: 0,
        total_balance: 0
    };
    try {
        balance = Array.isArray(balance) ? balance : [];
        balance.forEach((elem) => {
            if (elem.indexOf(process.env.REACT_APP_SYSTEM_TOKEN_NAME) !== -1) {
                accInfo.unstaked = !isNaN(Number(elem.split(` `)[0])) ? Number(elem.split(` `)[0]) : 0;
            }
        });
        if (account.refund_request) {
            accInfo.unstaking = Number(account.refund_request.resource_amount.split(` `)[0]);
        }
        if( stake.staked ){
            accInfo.staked = Number(stake.staked.split(` `)[0]);
        }
        accInfo.total_balance = round(accInfo.unstaked + accInfo.unstaking - accInfo.staked, 4);
        return accInfo;
    } catch (e) {
        console.log('[action.js calcBalance] CATCH:'.red, e.message);
        return accInfo;
    }
};
