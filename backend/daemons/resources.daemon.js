import colors from "colors";
import { api } from "../helpers/index.js";

let RESOURCES_COST = { ram_fee:0, cpu_fee:0, net_fee:0 };

export const startResourcesDaemon = async () => {
	try {
		const res = await api('POST', 'chain', 'get_table_rows', {
			code: process.env.REACT_APP_SYSTEM_ACCOUNT,
			scope: process.env.REACT_APP_SYSTEM_ACCOUNT,
			table: 'configfee',
			limit: 1,
			json: true
		});
		if(!res.error){
			RESOURCES_COST = res.rows[0];
		}
	} catch (e) {
		console.log('[daemons startResourcesDaemon] CATCH:'.red, e.message);
	}
};

export const getResourcesCost = () => {
	return RESOURCES_COST;
};