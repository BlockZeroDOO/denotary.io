import request from "request";
import colors from "colors";

export const sleep = (ms) => {
    return new Promise(resolve => {
        setTimeout(resolve, ms)
    })
};

const asyncRequest = (options) => {
    return new Promise(function (resolve, reject) {
        try {
            request(options, function (error, response, body) {
                if (error) {
                    reject(error);
                }
                try {
                    resolve(JSON.parse(body));
                } catch (e) {
                    console.log('[server/helpers asyncRequest] --> CATCH: ', e.message);
                    reject(error);
                }
            });
        } catch (e) {
            console.log('[server/helpers asyncRequest] CATCH: ', e.message);
        }
    });
}

export const api = async (method, type, action, body, version) => {
    if (!version) {
        version = 'v1'
    }
    var options = {
        method: method,
        url: `${process.env.REACT_APP_NODE_API_URI}/${version}/${type}/${action}`,
        headers: { accept: 'application/json', 'content-type': 'application/json' },
        body: body,
        timeout: 3000
    };

    console.log(options);
    try {
        return await asyncRequest(options)
    } catch (e) {
        console.log('[server/helpers api] CATCH: ', e.message);
        return false
    }
};

export const getCoffeHold = async () => {
    let CoffeHold = {
        total_accounts: 0,
        total_staked: '0.0000 NCH',
        total_rewards: [],
        total_claimed: []
    }
    var options = {
        method: 'GET',
        url: 'https://history.globalforce.io/v1/chain/get_table_rows?code=nch.hold&scope=nch.hold&table=stakeconfig&index_position=1&json=true&limit=1',
        timeout: 3000
    };
    try {
        var res = await asyncRequest(options);
        CoffeHold.total_accounts = res.rows[0].total_accounts;
        CoffeHold.total_staked = res.rows[0].total_staked;
        CoffeHold.total_rewards = res.rows[0].total_rewards;
        CoffeHold.total_claimed = res.rows[0].total_claimed;
    } catch (e) {
        console.log('[server/helpers getCoffeHold] CATCH: ', e.message);
    }
    return CoffeHold;
};

export const getNetworkStats = async () => {
    let NetworkStat = {
        user_count: 0,
        supply: 0,
        market_cap: 0
    }
    var options = {
        method: 'GET',
        url: 'https://history.globalforce.io/api/usercount/nch',
        timeout: 3000
    };
    try {
        var res = await asyncRequest(options);
        NetworkStat.user_count = res;
    } catch (e) {
        console.log('[server/helpers getNetworkStats user_count] CATCH: ', e.message);
    }
    //{"CFF":{"supply":"1628245835.7558 CFF","max_supply":"19998848467.7819 CFF","issuer":"eosio"}}
    var options = {
        method: 'GET',
        url: 'https://history.globalforce.io/v1/chain/get_currency_stats?code=eosio.token&symbol=NCH',
        timeout: 3000
    };
    try {
        var res = await asyncRequest(options);
        NetworkStat.supply = parseFloat(res['NCH'].supply.split(' ')[0]).toFixed(4);
    } catch (e) {
        console.log('[server/helpers getNetworkStats supply] CATCH: ', e.message);
    }
    return NetworkStat;
};

export const LoadMarketPricePancake = async () => {
    var options = {
        method: 'GET',
        url: process.env.REACT_APP_MARKET_CHART,
        timeout: 3000
    };
    try {
        return await asyncRequest(options);
    } catch (e) {
        console.log('[server/helpers LoadMarketPricePancake] CATCH: ', e.message);
        return 0;
    }
};

export const LoadMarketPriceCoffe = async () => {
    var options = {
        method: 'GET',
        url: process.env.REACT_APP_MARKET_CHART_COFFE,
        timeout: 3000
    };
    try {
        return await asyncRequest(options);
    } catch (e) {
        console.log('[server/helpers LoadMarketPriceCoffe] CATCH: ', e.message);
        return 0;
    }
};

export const producerInfo = async (url) => {
    var options = {
        method: 'GET',
        url: url,
        timeout: 3000
    };
    try {
        return await asyncRequest(options);
    } catch (e) {
        console.log('[server/helpers producerInfo] CATCH: ', e.message);
        return false
    }
};

export const DifferenceInDays = (d1, d2) => {
    const data2 = new Date(d2 + 'Z')
    const DifferenceInTime = d1.getTime() - data2.getTime();
    const DifferenceInDays = DifferenceInTime / (1000 * 3600 * 24);
    return DifferenceInDays
}
