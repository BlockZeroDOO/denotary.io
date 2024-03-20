import colors from "colors";
import BigNumber from "bignumber.js";
import { getInfo } from "./daemons/index.js";
import { getPriceInfo, getPriceContract } from "./daemons/prices.daemon.js";
import { getProducerAccount } from "./daemons/producers.daemon.js";
import { api, getNfts, getProducerJson } from "./helpers/index.js";

export const getTokens = async (account) => {
    try {
        var tokens = await api(`GET`, `state`, `get_tokens?account=${account}`, `{}`, `v2`);
        if (tokens.tokens) {
            tokens.tokens.forEach((token) => {
                token.swap_token = false;
                var tok = getPriceInfo(token.contract, token.symbol);
                if (tok.contract) {
                    token.swap_token = true;
                }
                token.amount = decimal(token.amount, token.precision) + ' ' + token.symbol;
                token.usdt = new BigNumber(new BigNumber(token.amount.split(' ')[0]) * new BigNumber(tok.price.split(' ')[0])).toFixed(token.precision) + ' USDT';
                return token;
            });
        }
        return tokens;
    } catch (e) {
        console.log('[action.js getTokens] CATCH:', e.message);
        return {};
    }
};

export const getBlock = async (id) => {
    try {
        return await api(`POST`, `chain`, `get_block`, `{"block_num_or_id":"${id}"}`);
    } catch (e) {
        console.log('[action.js getBlock] CATCH:'.red, e.message);
        return {};
    }
};

export const getTransaction = async (id) => {
    try {
        return await api(`GET`, `history`, `get_transaction?id=${id}`, `{}`, `v2`);
    } catch (e) {
        console.log('[action.js getTransaction] CATCH:'.red, e.message);
        return {};
    }
};

export const getActions = async (id, from, offset/*, position*/) => {
    try {
        return await api('POST', 'history', 'get_actions', {
            pos: from,
            offset: offset,
            account_name: id
        });
    } catch (e) {
        console.log('[action.js getActions] CATCH:'.red, e.message);
        return {};
    }
};

export const getTable = async (code, table, scope, index_position = 1, key_type = 'i64', upper_bound, lower_bound, limit) => {
    try {
        if (typeof key_type !== 'string') {
            key_type = 'i64';
        }
        if (index_position == 1) {
            key_type = 'i64';
        }
        if (upper_bound == '') {
            upper_bound = null;
        }
        if (lower_bound == '') {
            lower_bound = null;
        }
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
        return {};
    }
};

export const getContract = async (account_name) => {
    try {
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
        return {};
    }
};

export const getAccountByPubkey = async (public_key, limit, skip) => {
    try {
        return await api(`GET`, `state`, `get_key_accounts?limit=${limit}&skip=${skip}&public_key=${public_key}&details=false`, `{}`, `v2`);
    } catch (e) {
        console.log('[action.js getAccountByPubkey] CATCH:'.red, e.message);
        return {};
    }
};

/*
http://127.0.0.1:14701/api/getAccount/eosio
*/
export const getAccount = async (id) => {
    try {
        const chainInfo = getInfo();
        const market = chainInfo.market;
        let accountInfo = { swap_token: false };
        const account = await api(`POST`, `chain`, `get_account`, `{"account_name":"${id}"}`);
        if (account.error) {
            return account;
        }
        accountInfo.account = account;
        const balanceInfo = await api(`POST`, `chain`, `get_currency_balance`, `{"code":"${process.env.REACT_APP_SYSTEM_TOKEN_NAME}", "symbol":"${process.env.REACT_APP_SYSTEM_TOKEN_NAME}", "account":"${id}"}`);
        accountInfo.balance = calcBalance(accountInfo.account, balanceInfo);
        accountInfo.balance.total_usd_value = parseFloat(parseFloat(accountInfo.balance.total_balance) * parseFloat(market.price)).toFixed(4);
        const bp = getProducerAccount(accountInfo.account.account_name);
        if (bp.producer) {
            accountInfo.producer = bp;
            accountInfo.producer.bp = await getProducerJson(accountInfo.producer.url);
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
        let price = getPriceContract(accountInfo.account.account_name);
        if (price && price.contract == accountInfo.account.account_name) {
            accountInfo.swap_token = true;
        }
        accountInfo.balance.total_balance = accountInfo.balance.total_balance + ' ' + process.env.REACT_APP_SYSTEM_TOKEN_NAME;
        return accountInfo;
    } catch (e) {
        console.log('[actions.js getAccount] CATCH:'.red, e.message);
        return {};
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
        tokenInfo.swap_token = false;
        let account = await api(`POST`, `chain`, `get_account`, `{"account_name":"${name}"}`);
        if (account.error) {
            return account;
        }
        tokenInfo.account = {
            name: name,
            created_time: '',
            permissions: [],
            balance: '0.0000 ' + symbol,
            usdt: '0.0000 USDT'

        };
        tokenInfo.account.created_time = account.created;
        tokenInfo.account.permissions = account.permissions;
        let holders = await api(`GET`, `topholders`, `gf/${name}/${symbol}/100`, `{}`, `api`);
        tokenInfo.holders = holders ? holders : [];
        let tokens = await api(`GET`, `state`, `get_tokens?account=${name}`, `{}`, `v2`);
        tokenInfo.tokens = tokens.tokens ? tokens.tokens : [];
        tokenInfo.tokens.forEach((token) => {
            token.swap_token = false;
            var tok = getPriceInfo(token.contract, token.symbol);
            if (tok.contract) {
                token.swap_token = true;
            }
            token.amount = decimal(token.amount, token.precision) + ' ' + token.symbol;
            token.usdt = new BigNumber(new BigNumber(token.amount.split(' ')[0]) * new BigNumber(tok.price.split(' ')[0])).toFixed(token.precision) + ' USDT';
            if (token.symbol.indexOf(process.env.REACT_APP_SYSTEM_TOKEN_NAME) !== -1) {
                tokenInfo.account.balance = token.amount;
                tokenInfo.account.usdt = token.usdt;
            }
            return token
        });
        let stat = await api(`GET`, `chain`, `get_table_rows?code=${tokenInfo.token_contract}&scope=${tokenInfo.token_symbol}&table=stat&index_position=1&json=true&limit=1`, `{}`, `v1`);
        tokenInfo.stat = stat.rows ? stat.rows[0] : {};
        let stake = await api(`GET`, `chain`, `get_table_rows?code=${tokenInfo.token_contract}&scope=${tokenInfo.token_contract}&table=stake&index_position=1&json=true&limit=1`, `{}`, `v1`);
        tokenInfo.stake = stake.rows ? stake.rows[0] : {};
        tokenInfo.price = getPriceInfo(tokenInfo.token_contract, tokenInfo.token_symbol);
        if (tokenInfo.price != null) {
            tokenInfo.swap_token = true;
            let config = await api(`GET`, `chain`, `get_table_rows?code=${tokenInfo.token_contract}&scope=${tokenInfo.token_contract}&table=config&index_position=1&json=true&limit=1`, `{}`, `v1`);
            tokenInfo.swap_config = config.rows ? config.rows[0] : {};
            let liquidity = await api(`GET`, `chain`, `get_table_rows?code=${tokenInfo.token_contract}&scope=${tokenInfo.token_contract}&table=balances&index_position=1&json=true&limit=1`, `{}`, `v1`);
            var swap_liquidity = liquidity.rows ? liquidity.rows[0] : false;
            if (tokenInfo.swap_config != {}) {
                tokenInfo.swap_config.networks.forEach((network) => {
                    var precision = Number(tokenInfo.swap_config.token.split(',')[0])
                    var symbol = tokenInfo.swap_config.token.split(',')[1]
                    network.transfer = decimal(network.transfer, precision) + ' ' + symbol;
                    network.swapout = decimal(network.swapout, precision) + ' ' + symbol;
                    const liquid = swap_liquidity.networks.find(x => x.network === network.network)
                    if (liquid) {
                        network.available = liquid.available;
                        network.min_swapin = liquid.min_swapin;
                    } else {
                        network.available = decimal(0, precision) + ' ' + symbol;
                        network.min_swapin = decimal(0, precision) + ' ' + symbol;
                    }
                    return network
                });
            }
        }
        let rates = await api(`GET`, `chain`, `get_table_rows?code=gf.price&scope=gf.price&table=rates&index_position=1&json=true&limit=1&lower_bound=${tokenInfo.token_contract}&upper_bound=${tokenInfo.token_contract}`, `{}`, `v1`);
        tokenInfo.rates = rates.rows ? rates.rows[0].rate : [];
        return tokenInfo;
    } catch (e) {
        console.log('[actions.js getToken] CATCH:'.red, e.message);
        return {};
    }
};

//https://history.dev.globalforce.io/api/nft/search?by=cid&query=2&limit=2&position=0&sort=desc
export const getNft = async (by, query, sort, position = 0, limit = 10) => {
    try {
        return await getNfts(getPriceInfo, { by, query, sort, position, limit });
    } catch (e) {
        console.log('[action.js getNft] CATCH:'.red, e.message);
        return {};
    }
};

//http://127.0.0.1:14701/api/getPrice/eosio.token/GFT
export const getPrice = async (contract, symbol) => {
    try {
        return getPriceInfo(contract, symbol);
    } catch (e) {
        console.log('[actions.js getPrice] CATCH:'.red, e.message);
        return {};
    }
};

const decimal = (value, decimals) => {
    var precision = '1';
    for (var i = 0; i < decimals; i++) {
        precision += '0'
    }
    return new BigNumber(value / Number(precision)).toFixed(decimals)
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
        accInfo.balance = Array.isArray(balance) ? balance : [];
        accInfo.balance.forEach((elem) => {
            if (elem.indexOf(process.env.REACT_APP_SYSTEM_TOKEN_NAME) !== -1) {
                accInfo.unstaked = !isNaN(Number(elem.split(` `)[0])) ? Number(elem.split(` `)[0]) : 0;
            }
        });
        if (account.refund_request) {
            accInfo.unstaking = Number(account.refund_request.resource_amount.split(` `)[0]);
        }
        accInfo.total_balance = round(accInfo.unstaked + accInfo.staked + accInfo.unstaking, 4);
        return accInfo;
    } catch (e) {
        console.log('[action.js calcBalance] CATCH:'.red, e.message);
        return accInfo;
    }
};
