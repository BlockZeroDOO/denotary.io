import colors from "colors";
import { api } from "../helpers/index.js";
import { getGlobalInfo } from "./global.daemon.js";

let BP_LIST = [];

//producer approve approve_date unclaimed
let BP_INFO = [];

//version last_update next_update period approved onblock
let BP_CONFIG = {};

//version ram_fee cpu_fee
let BP_FEE = {};

export const startProducersDaemon = async () => {
	try {
		const global = getGlobalInfo();
		const producersList = await api('POST', 'chain', 'get_table_rows', {
			json: true,
			code: process.env.REACT_APP_SYSTEM_ACCOUNT,
			scope: process.env.REACT_APP_SYSTEM_ACCOUNT,
			table: "producers",
			limit: 500
		});
		if (typeof producersList.rows == 'object') {
			const sortedProducers = producersList.rows.filter(item => item.is_active).sort((a, b) => {
				return b.total_votes - a.total_votes;
			});
			let _BP_LIST = countRate(sortedProducers, global.total_producer_vote_weight);
			_BP_LIST = _BP_LIST.slice(0, 21);
			for (var i = 0; i < BP_LIST.length; i++) {
				for (var ii = 0; ii < _BP_LIST.length; ii++) {
					let info = BP_INFO.filter(item => {
						return item.producer === _BP_LIST[ii].owner;
					});
					if (info.length) {
						_BP_LIST[ii].approve_date = info[0].approve_date;
						_BP_LIST[ii].unclaimed = info[0].unclaimed;
					}
					if (BP_LIST[i].owner === _BP_LIST[ii].owner) {
						if ((_BP_LIST[ii].unpaid_blocks - BP_LIST[i].unpaid_blocks) > 0) {
							_BP_LIST[ii].unpaid_blocks = _BP_LIST[ii].unpaid_blocks - BP_LIST[i].unpaid_blocks;
							_BP_LIST[ii].tag = 'Produced';
						}
					}
				}
			}
			BP_LIST = _BP_LIST;
		}
		await loadBPinfo();
		await loadBPconfig();
		await loadBPfee();
	} catch (e) {
		console.log('[daemons startProducersDaemon] CATCH:'.red, e.message);
	}
};

const loadBPinfo = async () => {
	try {
		var data = [];
		var more = true;
		var lower_bound = null;
		do {
			const load = await api('POST', 'chain', 'get_table_rows', {
				json:true,
				code: process.env.REACT_APP_SYSTEM_ACCOUNT,
				scope: process.env.REACT_APP_SYSTEM_ACCOUNT,
				table: "approvebp",
				lower_bound: lower_bound,
				upper_bound: null,
				limit: 500
			});
			more = load.more;
			if (load.rows.length > 0) {
				lower_bound = load.rows.slice(-1).pop()['producer'];
				if (load.more) {
					load.rows.pop();
				}
				data = data.concat(load.rows);
			}
		} while (more);
		BP_INFO = data;
	} catch (e) {
		console.log('[daemons startProducersDaemon loadBPinfo] CATCH:'.red, e);
	}
};

const loadBPconfig = async () => {
	try {
		const load = await api('POST', 'chain', 'get_table_rows', {
			json:true,
			code: process.env.REACT_APP_SYSTEM_ACCOUNT,
			scope: process.env.REACT_APP_SYSTEM_ACCOUNT,
			table: "configbp",
			lower_bound: 0,
			upper_bound: 0,
			limit: 1
		});
		BP_CONFIG = load.rows[0];
	} catch (e) {
		console.log('[daemons startProducersDaemon loadBPconfig] CATCH:'.red, e);
	}
};

const loadBPfee = async () => {
	try {
		const load = await api('POST', 'chain', 'get_table_rows', {
			json:true,
			code: process.env.REACT_APP_SYSTEM_ACCOUNT,
			scope: process.env.REACT_APP_SYSTEM_ACCOUNT,
			table: "configfee",
			lower_bound: 0,
			upper_bound: 0,
			limit: 1
		});
		BP_FEE = load.rows[0];
	} catch (e) {
		console.log('[daemons startProducersDaemon loadBPfee] CATCH:'.red, e);
	}
};

const countRate = (producers, totalProducerVoteWeight) => {
	return producers.map((elem, index) => {
		if (elem.is_active == 1) {
			if (elem.unpaid_blocks > 0) {
				elem.tag = 'Active';
			} else {
				elem.tag = 'Rotated';
			}
		} else {
			elem.tag = 'Standby';
		}
		elem.total_votes = Number(elem.total_votes);
		elem.index = index + 1;
		return elem;
	});
};

export const getProducerList = () => {
	return BP_LIST;
};