import colors from "colors";
import { api } from "../helpers/index.js";

let updater = {
	now:0,
	loadBPreg:0,
	loadBPjoin: 0,
	loadBPapprove: 0,
	loadBPhistory: 0,
	loadBPconfig: 0,
	loadBPhold: 0,
	loadBPfee: 0,
}

//all bp
let BP_ALL = [];

//who active
let BP_LIST = [];

//producers - owner is_active url unpaid_blocks
let BP_REG = [];

//roundsbp - version round_id round_every_blk join_bp_by_round required_part_of_bp skip_round_to_unactive last_update
let BP_ROUND = {};

//randombp - producer producer_key rnd is_active round_id join_rounds skip_rounds blk producer_authority last_update
let BP_JOIN_ROUND = [];

//approvebp - producer approve approve_date unclaimed
let BP_APPROVE = [];

//historyround - round_id producers date_update
let BP_HISTORY = {};

//configbp - version last_update next_update period approved onblock
let BP_CONFIG = {};

//holdfeebp - version percent
let BP_HOLD = {};

//configfee - version ram_fee cpu_fee
let BP_FEE = {};

export const startProducersDaemon = async () => {
	var date = new Date();
	updater.now = Math.floor(date.getTime()/1000);
	try {
		const roundsbp = await api('POST', 'chain', 'get_table_rows', {
			json:true,
			code: process.env.REACT_APP_SYSTEM_ACCOUNT,
			scope: process.env.REACT_APP_SYSTEM_ACCOUNT,
			table: "roundsbp",
			lower_bound: 0,
			limit: 1
		});
		if(roundsbp.error){ return; }
		BP_ROUND = roundsbp.rows[0];
		await loadBPjoin();
		await loadBPapprove();
		await loadBPreg();
		await loadBPhistory();
		await loadBPconfig();
		await loadBPhold();
		await loadBPfee();
		
		BP_LIST = [];
		for (var i = 0; i < BP_JOIN_ROUND.length; i++) {
			var bp = {};
			bp.producer = BP_JOIN_ROUND[i].producer;
			bp.is_active = BP_JOIN_ROUND[i].is_active;
			bp.round_id = BP_JOIN_ROUND[i].round_id;
			bp.join_rounds = BP_JOIN_ROUND[i].join_rounds;
			bp.skip_rounds = BP_JOIN_ROUND[i].skip_rounds;
			bp.blk = BP_JOIN_ROUND[i].blk;
			bp.rnd = BP_JOIN_ROUND[i].rnd;
			bp.last_update = BP_JOIN_ROUND[i].last_update;
			bp.tag = bp.is_active ? 'Active' : 'Rotated';
			
			let obj1 = BP_APPROVE.find(o => o.producer === bp.producer);
			if(typeof obj1 !== 'object'){ obj1 = false; }
			bp.approve = obj1 ? obj1.approve : '0.0000 '+process.env.REACT_APP_SYSTEM_TOKEN_NAME;
			bp.approve_date = obj1 ? obj1.approve_date : 0;
			bp.unclaimed = obj1 ? obj1.unclaimed : '0.0000 '+process.env.REACT_APP_SYSTEM_TOKEN_NAME;
			
			let obj2 = BP_REG.find(o => o.owner === bp.producer);
			if(typeof obj2 !== 'object'){ obj2 = false; }
			bp.unpaid_blocks = obj2 ? obj2.unpaid_blocks : 0;
			bp.url = obj2 ? obj2.url : '';
			bp.tag = obj2 ? bp.tag : 'Standby';
			BP_LIST.push(bp);
		}
	} catch (e) {
		console.log('[daemons startProducersDaemon] CATCH:'.red, e.message);
	}
};

const loadBPjoin = async () => {
	if((updater.loadBPjoin + 2) > updater.now){return;}
	updater.loadBPjoin = updater.now;
	try {
		var data = [];
		var more = true;
		var lower_bound = null;
		do {
			const load = await api('POST', 'chain', 'get_table_rows', {
				json:true,
				code: process.env.REACT_APP_SYSTEM_ACCOUNT,
				scope: process.env.REACT_APP_SYSTEM_ACCOUNT,
				table: 'randombp',
				index_position: 3,
				key_type: 'i64',
				lower_bound: BP_ROUND.round_id,
				upper_bound: BP_ROUND.round_id,
				limit: BP_ROUND.join_bp_by_round+1
			});
			if(load.error){ return; }
			more = load.more;
			if (load.rows && load.rows.length > 0) {
				lower_bound = load.rows.slice(-1).pop()['producer'];
				if (load.more) {
					load.rows.pop();
				}
				data = data.concat(load.rows);
			}
		} while (more);
		BP_JOIN_ROUND = data;
	} catch (e) {
		console.log('[daemons startProducersDaemon loadBPjoin] CATCH:'.red, e);
	}
};

const loadBPapprove = async () => {
	if((updater.loadBPapprove + 3) > updater.now){return;}
	updater.loadBPapprove = updater.now;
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
			if(load.error){ return; }
			more = load.more;
			if (load.rows && load.rows.length > 0) {
				lower_bound = load.rows.slice(-1).pop()['producer'];
				if (load.more) {
					load.rows.pop();
				}
				data = data.concat(load.rows);
			}
		} while (more);
		BP_APPROVE = data;
	} catch (e) {
		console.log('[daemons startProducersDaemon loadBPapprove] CATCH:'.red, e);
	}
};

const loadBPreg = async () => {
	if((updater.loadBPreg + 3) > updater.now){return;}
	updater.loadBPreg = updater.now;
	try {
		var data = [];
		var more = true;
		var lower_bound = null;
		do {
			const load = await api('POST', 'chain', 'get_table_rows', {
				json:true,
				code: process.env.REACT_APP_SYSTEM_ACCOUNT,
				scope: process.env.REACT_APP_SYSTEM_ACCOUNT,
				table: "producers",
				lower_bound: lower_bound,
				limit: 500
			});
			if(load.error){ return; }
			more = load.more;
			if (load.rows && load.rows.length > 0) {
				lower_bound = load.rows.slice(-1).pop()['producer'];
				if (load.more) {
					load.rows.pop();
				}
				data = data.concat(load.rows);
			}
		} while (more);
		BP_REG = data;
		BP_ALL = [];
		for (var i = 0; i < BP_REG.length; i++) {
			var bp = {};
			bp.producer = BP_REG[i].owner;
			bp.is_active = BP_REG[i].is_active;
			let obj1 = BP_JOIN_ROUND.find(o => o.producer === bp.producer);
			if(typeof obj1 !== 'object'){ obj1 = false; }
			bp.round_id = obj1 ? obj1.round_id : 0;
			bp.join_rounds = obj1 ? obj1.join_rounds : 0;
			bp.skip_rounds = obj1 ? obj1.skip_rounds : 0;
			bp.blk = obj1 ? obj1.blk : 0;
			bp.rnd = obj1 ? obj1.rnd : 0;
			bp.last_update = obj1 ? obj1.last_update : 0;
			
			let obj2 = BP_APPROVE.find(o => o.producer === bp.producer);
			if(typeof obj2 !== 'object'){ obj2 = false; }
			bp.approve = obj2 ? obj2.approve : '0.0000 '+process.env.REACT_APP_SYSTEM_TOKEN_NAME;
			bp.approve_date = obj2 ? obj2.approve_date : 0;
			bp.unclaimed = obj2 ? obj2.unclaimed : '0.0000 '+process.env.REACT_APP_SYSTEM_TOKEN_NAME;
			
			bp.unpaid_blocks = BP_REG[i].unpaid_blocks;
			bp.url = BP_REG[i].url;
			bp.tag = 'Standby';
			if(bp.is_active && obj1){
				bp.tag = 'Active';
			}else if(bp.is_active && !obj1){
				bp.tag = 'Rotated';
			}
			BP_ALL.push(bp);
		}
	} catch (e) {
		console.log('[daemons startProducersDaemon loadBPreg] CATCH:'.red, e);
	}
};

const loadBPhistory = async () => {
	if((updater.loadBPhistory + 2) > updater.now){return;}
	updater.loadBPhistory = updater.now;
	try {
		const load = await api('POST', 'chain', 'get_table_rows', {
			json:true,
			code: process.env.REACT_APP_SYSTEM_ACCOUNT,
			scope: process.env.REACT_APP_SYSTEM_ACCOUNT,
			table: "historyround",
			lower_bound: BP_ROUND.round_id-1,
			upper_bound: BP_ROUND.round_id-1,
			limit: 1
		});
		if(load.error){ return; }
		BP_HISTORY = load.rows[0];
	} catch (e) {
		console.log('[daemons startProducersDaemon loadBPhistory] CATCH:'.red, e);
	}
};

const loadBPconfig = async () => {
	if((updater.loadBPconfig + 30) > updater.now){return;}
	updater.loadBPconfig = updater.now;
	try {
		const load = await api('POST', 'chain', 'get_table_rows', {
			json:true,
			code: process.env.REACT_APP_SYSTEM_ACCOUNT,
			scope: process.env.REACT_APP_SYSTEM_ACCOUNT,
			table: "configbp",
			lower_bound: 0,
			limit: 1
		});
		if(load.error){ return; }
		BP_CONFIG = load.rows[0];
	} catch (e) {
		console.log('[daemons startProducersDaemon loadBPconfig] CATCH:'.red, e);
	}
};

const loadBPhold = async () => {
	if((updater.loadBPhold + 10) > updater.now){return;}
	updater.loadBPhold = updater.now;
	try {
		const load = await api('POST', 'chain', 'get_table_rows', {
			json:true,
			code: process.env.REACT_APP_SYSTEM_ACCOUNT,
			scope: process.env.REACT_APP_SYSTEM_ACCOUNT,
			table: "holdfeebp",
			lower_bound: 0,
			limit: 1
		});
		if(load.error){ return; }
		BP_HOLD = load.rows[0];
	} catch (e) {
		console.log('[daemons startProducersDaemon loadBPhold] CATCH:'.red, e);
	}
};
const loadBPfee = async () => {
	if((updater.loadBPfee + 120) > updater.now){return;}
	updater.loadBPfee = updater.now;
	try {
		const load = await api('POST', 'chain', 'get_table_rows', {
			json:true,
			code: process.env.REACT_APP_SYSTEM_ACCOUNT,
			scope: process.env.REACT_APP_SYSTEM_ACCOUNT,
			table: "configfee",
			lower_bound: 0,
			limit: 1
		});
		if(load.error){ return; }
		BP_FEE = load.rows[0];
	} catch (e) {
		console.log('[daemons startProducersDaemon loadBPfee] CATCH:'.red, e);
	}
};

export const getProducerAccount = (producer) => {
	let bp = BP_ALL.filter(item => {
		return item.producer === producer;
	});
	if (bp.length) { return bp[0]; }
	return {};
};

export const getNetworkConfig = () => {
	try{
		var config = {
			rndproduce: {},
			payproduce: {},
			percenthold: {},
			networkfee: {}
		};
		config.rndproduce.round_id = BP_ROUND.round_id;
		config.rndproduce.round_every_blk = BP_ROUND.round_every_blk;
		config.rndproduce.join_bp_by_round = BP_ROUND.join_bp_by_round;
		config.rndproduce.required_part_of_bp = BP_ROUND.required_part_of_bp;
		config.rndproduce.skip_round_to_unactive = BP_ROUND.skip_round_to_unactive;
		config.rndproduce.last_update = BP_ROUND.last_update;
		
		config.payproduce.next_update = BP_CONFIG.next_update;
		config.payproduce.last_update = BP_CONFIG.last_update;
		config.payproduce.period = BP_CONFIG.period;
		config.payproduce.approved = BP_CONFIG.approved;
		config.payproduce.onblock = BP_CONFIG.onblock;
		config.payproduce.totalbp = BP_ALL.length;

		config.percenthold.percent = BP_HOLD.percent;

		config.networkfee.ram = BP_FEE.ram_fee;
		config.networkfee.cpu = BP_FEE.cpu_fee;
		return config;
	}catch(e){
		console.log('[daemons/producers.daemon getNetworkConfig] CATCH:'.red, e);
	}
};

export const getProducerList = () => {
	return BP_LIST;
};

export const getLastProducerSize = () => {
	return BP_ROUND.join_bp_by_round;
};