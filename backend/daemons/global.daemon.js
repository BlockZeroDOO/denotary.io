import colors from "colors";
import { api } from "../helpers/index.js";

let updater = { now:0, daemon:0 };

let GLOBAL_INFO = {};

export const startGlobalDaemon = async () => {
	var date = new Date();
	updater.now = Math.floor(date.getTime()/1000);
	if((updater.daemon + 30) > updater.now){return;}
	updater.daemon = updater.now;
	try {
		const globalInfo = await api('POST', 'chain', 'get_table_rows', {
			code: process.env.REACT_APP_SYSTEM_ACCOUNT,
			scope: process.env.REACT_APP_SYSTEM_ACCOUNT,
			table: 'global',
			limit: 1,
			json: true
		});
		if(!globalInfo.error){
			GLOBAL_INFO = globalInfo.rows[0];
		}
	} catch (e) {
		console.log('[daemons startGlobalDaemon] CATCH:'.red, e.message);
	}
};

export const getGlobalInfo = () => {
	return GLOBAL_INFO;
};