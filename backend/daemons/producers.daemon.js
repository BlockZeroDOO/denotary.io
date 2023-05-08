import { api } from "../helpers/index.js";
import { getGlobalInfo } from "./global.daemon.js";

let PRODUCERS_LIST = [];

export const startProducersDaemon = async () => {
	try {
		const global = getGlobalInfo();
		const producersList = await api('POST', 'chain', 'get_table_rows', '{"json":true, "code":"' + process.env.REACT_APP_SYSTEM_ACCOUNT + '", "scope":"' + process.env.REACT_APP_SYSTEM_ACCOUNT + '", "table":"producers", "limit":1000 }');
		if (typeof producersList.rows == 'object') {
			const sortedProducers = producersList.rows.filter(item => item.is_active).sort((a, b) => {
				return b.total_votes - a.total_votes;
			});
			let _PRODUCERS_LIST = countRate(sortedProducers, global.total_producer_vote_weight);
			_PRODUCERS_LIST = _PRODUCERS_LIST.slice(0, 21);
			for (var i = 0; i < PRODUCERS_LIST.length; i++) {
				for (var ii = 0; ii < _PRODUCERS_LIST.length; ii++) {
					if (PRODUCERS_LIST[i].owner === _PRODUCERS_LIST[ii].owner) {
						_PRODUCERS_LIST[i].incoming_blocks = 0;
						if ((_PRODUCERS_LIST[i].unpaid_blocks - PRODUCERS_LIST[ii].unpaid_blocks) > 0) {
							_PRODUCERS_LIST[i].incoming_blocks = _PRODUCERS_LIST[i].unpaid_blocks - PRODUCERS_LIST[ii].unpaid_blocks;
							_PRODUCERS_LIST[i].tag = 'Produced';
						}
					}
				}
			}
			PRODUCERS_LIST = _PRODUCERS_LIST;
		}
	} catch (e) {
		console.log('[server/daemons startProducersDaemon] CATCH: ', e.message);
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
		elem.rate = Number(elem.total_votes / totalProducerVoteWeight * 100);
		elem.rewards = Number((elem.total_votes / totalProducerVoteWeight) * (0.3));
		elem.incoming_blocks = elem.unpaid_blocks;
		return elem;
	});
};

export const getProducerList = () => {
	return PRODUCERS_LIST;
};
