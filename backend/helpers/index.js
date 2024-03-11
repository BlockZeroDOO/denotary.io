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
				try{
					if(response.statusCode != 200){
					/*
					500 {"code":500,"message":"Internal Service Error","error":{"code":0,"name":"exception","what":"unspecified","details":[{"message":"unknown key (boost::tuples::tuple<bool, eosio::chain::name, boost::tuples::null_type, boost::tuples::null_type, boost::tuples::null_type, boost::tuples::null_type, boost::tuples::null_type, boost::tuples::null_type, boost::tuples::null_type, boost::tuples::null_type>): (0 eosdio)","file":"http_plugin.cpp","line_number":968,"method":"handle_exception"}]}}
					
					400 {"statusCode":400,"error":"Bad Request","message":"body.code should match pattern \"^(eosio[\\.][a-z1-5]{1,6})([a-j]{1})?$\", body.code should match pattern \"^([a-z]{1}[a-z1-5]{11})([a-j]{1})?$\", body.code should match pattern \"^([a-z1-5]{1,12})([a-j]{1})?$\", body.code should match pattern \"^([a-z1-5]{1}[a-z1-5\\.]{0,10}[a-z1-5]{1})([a-j]{1})?$\", body.code should match some schema in anyOf"}
					*/
						var err = JSON.parse(body);
						//NODEOS
						if(err.code && err.message && err.error){
							resolve({
								error: true,
								code: err.code,
								message: err.error.details[0].message
							});
						}
						//HTTP
						if(err.statusCode && err.message){
							resolve({
								error: true,
								code: err.statusCode,
								message: err.message
							});
						}
					}
				}catch(e){}
                if (error) { reject(error); }
                try {
                    resolve(JSON.parse(body));
                } catch (e) {
                    console.log('[helpers asyncRequest] --> CATCH:'.red, e.message, options, error, response, body);
                    reject(error);
                }
            });
        } catch (e) {
            console.log('[helpers asyncRequest] CATCH:'.red, e.message);
        }
    });
}

export const api = async (method, type, action, body, version) => {
    if (typeof version !== 'string') { version = 'v1' }
	try{
		if (typeof body !== 'string'){
			body = JSON.stringify(body);
		}
	}catch(e){}
    var options = {
        method: method,
        url: `${process.env.REACT_APP_NODE_API_URI}/${version}/${type}/${action}`,
        headers: { accept: 'application/json', 'content-type': 'application/json' },
        body: body,
        timeout: 3000
    };
    try {
        return await asyncRequest(options)
    } catch (e) {
        console.log('[helpers api] CATCH:'.red, e.message, options);
        return false
    }
};

//https://history.dev.globalforce.io/api/nft/search?by=cid&query=2&limit=2&position=0&sort=desc
export const getNfts = async (getPriceInfo, req) => {
	let data = {
		total : 0,
		result : [],
		LIMIT : req.limit,
		POSITION : req.position
	};
    var options = {
        method: 'GET',
        url: process.env.REACT_APP_NODE_API_URI+'/api/nft/search?by='+req.by+'&query='+req.query+'&limit='+req.limit+'&position='+req.position+'&sort='+req.sort,
        timeout: 3000
    };
    try {
        var load = await asyncRequest(options);
		for (let i = 0; i < load.result.length; i++) {
			load.result[i].usdt = '0.0000 USDT';
			if(load.result[i].sell == 1){
				var c = load.result[i].price.split(' ')[0];
				var t = load.result[i].price.split(' ')[1];
				var usdt = getPriceInfo(load.result[i].token, t);
				if(usdt){
					var p = usdt.price.split(' ')[0];
					load.result[i].usdt = parseFloat( parseFloat(p) * parseFloat(c) ).toFixed(4)+' USDT';
				}
			}
		}
		return load;
    } catch (e) {
        console.log('[helpers getNfts] CATCH:'.red, e.message, options);
		return data;
    }
};

export const getHold = async () => {
    let data = {
        total_accounts: 0,
        total_staked: '0.0000 '+process.env.REACT_APP_SYSTEM_TOKEN_NAME,
        total_rewards: [],
        total_claimed: []
    }
    var options = {
        method: 'GET',
        url: process.env.REACT_APP_NODE_API_URI+'/v1/chain/get_table_rows?code=gf.hold&scope=gf.hold&table=stakeconfig&index_position=1&json=true&limit=1',
        timeout: 3000
    };
	var res = {};
    try {
        res = await asyncRequest(options);
        data.total_accounts = res.rows[0].total_accounts;
        data.total_staked = res.rows[0].total_staked;
        data.total_rewards = res.rows[0].total_rewards;
        data.total_claimed = res.rows[0].total_claimed;
    } catch (e) {
        console.log('[helpers getHold] CATCH:'.red, e.message, options, res);
    }
    return data;
};

export const getNetworkStats = async () => {
    let NetworkStat = {
        user_count: 0,
        supply: 0,
        market_cap: 0
    }
    var options = {
        method: 'GET',
        url: process.env.REACT_APP_NODE_API_URI+'/api/usercount/gf',
        timeout: 3000
    };
    try {
        var res = await asyncRequest(options);
        NetworkStat.user_count = res;
    } catch (e) {
        console.log('[helpers getNetworkStats user_count] CATCH:'.red, e.message, options);
    }
    var options = {
        method: 'GET',
        url: process.env.REACT_APP_NODE_API_URI+'/v1/chain/get_currency_stats?code=eosio.token&symbol='+process.env.REACT_APP_SYSTEM_TOKEN_NAME,
        timeout: 3000
    };
    try {
        var res = await asyncRequest(options);
        NetworkStat.supply = parseFloat(res[process.env.REACT_APP_SYSTEM_TOKEN_NAME].supply.split(' ')[0]).toFixed(4);
    } catch (e) {
        console.log('[helpers getNetworkStats supply] CATCH:'.red, e.message, options);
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
        console.log('[helpers LoadMarketPricePancake] CATCH:'.red, e.message, options);
        return 0;
    }
};

export const LoadMarketPriceMain = async () => {
    var options = {
        method: 'GET',
        url: process.env.REACT_APP_MARKET_CHART_MAIN,
        timeout: 3000
    };
    try {
        return await asyncRequest(options);
    } catch (e) {
        console.log('[helpers LoadMarketPriceMain] CATCH:'.red, e.message, options);
        return 0;
    }
};

export const getProducerJson = async (url) => {
    var options = {
        method: 'GET',
        url: url + "/bp.json",
        timeout: 3000
    };
    try {
        return await asyncRequest(options);
    } catch (e) {
        console.log('[helpers getProducerJson] CATCH:'.red, e.message, options);
        return {}
    }
};
