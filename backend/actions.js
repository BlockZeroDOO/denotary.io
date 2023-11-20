import colors from "colors";
import { getInfo } from "./daemons/index.js";
import { getVoterInfo } from "./daemons/voters.daemon.js";
import { getPriceInfo } from "./daemons/prices.daemon.js";
import { api, getNfts, producerInfo } from "./helpers/index.js";

export const getTokens = async (account) => {
    try {
        return await api(`GET`, `state`, `get_tokens?account=${account}`, `{}`, `v2`);
    } catch (e) {
        console.log('[action.js getTokens] CATCH:', e.message);
    }
};

export const getBlock = async (id) => {
    try {
        return await api(`POST`, `chain`, `get_block`, `{"block_num_or_id":"${id}"}`);
    } catch (e) {
        console.log('[action.js getBlock] CATCH:'.red, e.message);
    }
};

export const getTransaction = async (id) => {
    try {
        return await api(`GET`, `history`, `get_transaction?id=${id}`, `{}`, `v2`);
    } catch (e) {
        console.log('[action.js getTransaction] CATCH:'.red, e.message);
    }
};

export const getActions = async (id, from, offset/*, position*/) => {
	try {
		/*const from = position ? position : 0;
		const offset = position ? 8 : 7;*/
		return await api(`POST`, `history`, `get_actions`, `{
			"pos":"${from}",
			"offset":"${offset}",
			"account_name":"${id}",
			"sort":"desc"
		}`);
	} catch (e) {
		console.log('[action.js getActions] CATCH:'.red, e.message);
	}
};

//https://dev.globalforce.io/api/getTable/gf.price/prices/gf.price/2
export const getTable = async (code, table, scope, index_position = 1, upper_bound, lower_bound/*, table_key = '', key_type = ''*/, limit) => {
	try {
		return await api(`POST`, `chain`, `get_table_rows`, `{
			"code": "${code}",
			"table": "${table}",
			"scope": "${scope}",
			"index_position": "${index_position}",
			"upper_bound": "${upper_bound}",
			"lower_bound": "${lower_bound}",
			"limit": "${limit}",
			"json": true
		}`);
	} catch (e) {
		console.log('[action.js getTable] CATCH:'.red, e.message);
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
	} catch (e) {
		console.log('[action.js getContract] CATCH:'.red, e.message);
	}
	return {};
};

export const getAccountByPubkey = async (public_key, limit, skip) => {
    try {
        return await api(`GET`, `state`, `get_key_accounts?limit=${limit}&skip=${skip}&public_key=${public_key}&details=false`, `{}`, `v2`);
    } catch (e) {
        console.log('[action.js getAccountByPubkey] CATCH:'.red, e.message);
    }
};

export const getProducer = async (url) => {
    try {
        return await producerInfo(url + "/bp.json");
    } catch (e) {
        console.log('[action.js getProducer] CATCH:'.red, e.message);
        return {};
    }
};

export const getVoters = async () => {
    try {
        return await api(`POST`, `chain`, `get_table_rows`, `{
			"json": true,
			"code": "${process.env.REACT_APP_SYSTEM_ACCOUNT}",
			"scope": "${process.env.REACT_APP_SYSTEM_ACCOUNT}",
			"table": "voters",
			"limit": "500"
		}`);
    } catch (e) {
        console.log('[action.js getVoters] CATCH:'.red, e.message);
        return {};
    }
};

const round = (value, decimals) => {
    return Number(Math.round(value + `e` + decimals) + `e-` + decimals);
};

const calcBalance = (account, balance) => {
    let accInfo = {
        staked: 0,
        unstaked: 0,
        unstaking: 0,
        total_balance: 0,
        balance: []
    };
    try {
        if (account && account.voter_info && account.voter_info.staked) {
            accInfo.staked = account.voter_info.staked / process.env.REACT_APP_SYSTEM_TOKEN_DECIMAL;
        }
        accInfo.balance = Array.isArray(balance) ? balance : [];
        accInfo.balance.forEach((elem) => {
            if (elem.indexOf(process.env.REACT_APP_SYSTEM_TOKEN_NAME) !== -1) {
                accInfo.unstaked = !isNaN(Number(elem.split(` `)[0])) ? Number(elem.split(` `)[0]) : 0;
            }
        });
        if (account.refund_request) {
            accInfo.unstaking = Number(account.refund_request.resource_amount.split(` `)[0]);
        }
        const total_resources = Number(account.total_resources.cpu_weight.split(` `)[0]);
        const self_delegated_bandwidth = account.self_delegated_bandwidth ? (Number(account.self_delegated_bandwidth.cpu_weight.split(` `)[0])) : 0;
        accInfo.total_balance = round(accInfo.unstaked + accInfo.staked + accInfo.unstaking, 4);
        return accInfo;
    } catch (e) {
        console.log('[action.js calcBalance] CATCH:'.red, e.message);
        return accInfo;
    }
};

const normalizeAccount = (account) => {
    let regularAccount = account;
    if (!regularAccount.total_resources) {
        regularAccount.total_resources = {
            "owner": account.account_name,
            "net_weight": "0 " + process.env.REACT_APP_SYSTEM_TOKEN_NAME,
            "cpu_weight": "0 " + process.env.REACT_APP_SYSTEM_TOKEN_NAME,
            "ram_bytes": 0
        };
        regularAccount.ram_quota = account.ram_usage;
        regularAccount.net_weight = 0;
        regularAccount.cpu_weight = 0;
        regularAccount.net_limit = {
            "used": 0,
            "available": 0,
            "max": 0
        };
        regularAccount.cpu_limit = {
            "used": 0,
            "available": 0,
            "max": 0
        };
    }
    if (!regularAccount.voter_info) {
        regularAccount.voter_info = {
            "pending_perstake_reward": 0,
            "producers": [],
            "last_undelegate_time": "1970-01-01T00:00:00.000",
            "last_reassertion_time": "1970-01-01T00:00:00.000",
            "stake_lock_time": "1970-01-01T00:00:00.000",
        };
    }
    return regularAccount;
};

export const getAccount = async (id) => {
    try {
        const chainInfo = getInfo();
        const market = chainInfo.market;
        let accountInfo = {};
        const account = await api(`POST`, `chain`, `get_account`, `{"account_name":"${id}"}`);
        accountInfo.account = account.account_name ? normalizeAccount(account) : null;
        const balanceInfo = await api(`POST`, `chain`, `get_currency_balance`, `{"code":"${process.env.REACT_APP_SYSTEM_TOKEN_NAME}", "symbol":"${process.env.REACT_APP_SYSTEM_TOKEN_NAME}", "account":"${id}"}`);
        accountInfo.balance = calcBalance(accountInfo.account, balanceInfo);
        accountInfo.balance.total_usd_value = parseFloat(parseFloat(accountInfo.balance.total_balance) * parseFloat(market.price)).toFixed(4);
        for (var i = 0; i < chainInfo.producers.length; i++) {
            if (chainInfo.producers[i].owner === accountInfo.account.account_name) {
                accountInfo.producer = chainInfo.producers[i];
                accountInfo.producer.position = i + 1;
                if (accountInfo.producer.unpaid_blocks != accountInfo.producer.expected_produced_blocks && accountInfo.producer.expected_produced_blocks > 0) {
                    accountInfo.balance.producer_per_vote_pay = ((accountInfo.producer.pending_pervote_reward * accountInfo.producer.unpaid_blocks) / accountInfo.producer.expected_produced_blocks) / process.env.REACT_APP_SYSTEM_TOKEN_DECIMAL;
                }
            }
        }
        const voter = getVoterInfo(accountInfo.account.account_name);
        if (voter.length) {
            accountInfo.account.voter_info = voter[0];
        }
        if (accountInfo.producer) {
            accountInfo.producer.bp = await getProducer(accountInfo.producer.url);
            //normalize values
            var pi = accountInfo.producer;
            accountInfo.producer.position = pi.position > 0 ? pi.position : 0;
            accountInfo.producer.total_votes > 0 ? pi.total_votes.toFixed(0) : 0;
            accountInfo.producer.rate = pi.rate > 0 ? pi.rate.toFixed(4) : pi.rate;
        }
        let address = await api(`GET`, `chain`, `get_table_rows?code=gf.address&scope=${accountInfo.account.account_name}&table=address&index_position=1&json=true&limit=1`, `{}`, `v1`);
        accountInfo.address = address.rows ? address.rows[0] : {};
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
		accountInfo.balance.total_balance = accountInfo.balance.total_balance+' '+process.env.REACT_APP_SYSTEM_TOKEN_NAME;
        return accountInfo;
    } catch (e) {
        console.log('[actions.js getAccount] CATCH:'.red, e.message);
        return {};
    }
};

export const getToken = async (name, symbol) => {
    try {
        const chainInfo = getInfo();
        const market = chainInfo.market;
        let tokenInfo = {};
        tokenInfo.token_contract = name;
        tokenInfo.token_symbol = symbol;
        const account = await api(`POST`, `chain`, `get_account`, `{"account_name":"${name}"}`);
        tokenInfo.account = account.account_name ? normalizeAccount(account) : false;
        const balanceInfo = await api(`POST`, `chain`, `get_currency_balance`, {
			code: process.env.REACT_APP_SYSTEM_TOKEN_ACCOUNT,
			symbol: process.env.REACT_APP_SYSTEM_TOKEN_NAME,
			account: name
		});
        tokenInfo.balance = calcBalance(tokenInfo.account, balanceInfo);
        tokenInfo.balance.total_usd_value = parseFloat(parseFloat(tokenInfo.balance.total_balance) * parseFloat(market.price)).toFixed(4);
        let topHolders = [];
        topHolders = await api(`GET`, `topholders`, `gf/${name}/${symbol}/100`, `{}`, `api`);
        tokenInfo.holders = topHolders ? topHolders : [];
        let address = await api(`GET`, `chain`, `get_table_rows?code=gf.address&scope=${tokenInfo.account.account_name}&table=address&index_position=1&json=true&limit=1`, `{}`, `v1`);
        tokenInfo.address = address.rows ? address.rows[0] : {};
        let config = await api(`GET`, `chain`, `get_table_rows?code=${tokenInfo.account.account_name}&scope=${tokenInfo.account.account_name}&table=config&index_position=1&json=true&limit=1`, `{}`, `v1`);
        tokenInfo.config = config.rows ? config.rows[0] : {};
        let balances = await api(`GET`, `chain`, `get_table_rows?code=${tokenInfo.account.account_name}&scope=${tokenInfo.account.account_name}&table=balances&index_position=1&json=true&limit=1`, `{}`, `v1`);
        tokenInfo.balances = balances.rows ? balances.rows[0] : [];
        let stat = await api(`GET`, `chain`, `get_table_rows?code=${tokenInfo.account.account_name}&scope=${tokenInfo.token_symbol}&table=stat&index_position=1&json=true&limit=1`, `{}`, `v1`);
        tokenInfo.stat = stat.rows ? stat.rows[0] : {};
        let prices = await api(`GET`, `chain`, `get_table_rows?code=gf.price&scope=gf.price&table=prices&index_position=1&json=true&limit=1&lower_bound=${tokenInfo.account.account_name}&upper_bound=${tokenInfo.account.account_name}`, `{}`, `v1`);
        tokenInfo.prices = prices.rows ? prices.rows[0] : {};
        let rates = await api(`GET`, `chain`, `get_table_rows?code=gf.price&scope=gf.price&table=rates&index_position=1&json=true&limit=1&lower_bound=${tokenInfo.account.account_name}&upper_bound=${tokenInfo.account.account_name}`, `{}`, `v1`);
        tokenInfo.rates = rates.rows ? rates.rows[0].rate : [];
		tokenInfo.balance.total_balance = tokenInfo.balance.total_balance+' '+process.env.REACT_APP_SYSTEM_TOKEN_NAME;
        return tokenInfo;
    } catch (e) {
        console.log('[actions.js getToken] CATCH:'.red, e.message);
    }
    return {};
};

//https://history.dev.globalforce.io/api/nft/search?by=cid&query=2&limit=2&position=0&sort=desc
export const getNft = async (by, query, sort, position = 0, limit = 10) => {
	try {
		return await getNfts( getPriceInfo, { by, query, sort, position, limit });
	} catch (e) {
		console.log('[action.js getNft] CATCH:'.red, e.message);
	}
	return {};
};

//http://127.0.0.1:14701/api/getPrice/eosio.token/GFT
export const getPrice = async (contract, symbol) => {
    try {		
        return getPriceInfo(contract, symbol);
    } catch (e) {
        console.log('[actions.js getPrice] CATCH:'.red, e.message);
    }
       return {};
};
