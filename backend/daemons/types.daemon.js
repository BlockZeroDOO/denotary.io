import colors from "colors";
import { api } from "../helpers/index.js";

let TYPES_LIST = [];

export const startTypesDaemon = async () => {
	try {
		var types = [];
		var more = true;
		var lower_bound = null;
		do {
			const load = await api('POST', 'chain', 'get_table_rows', {
				code: 'gf.types',
				scope: 'gf.types',
				table: 'types',
				lower_bound: lower_bound,
				limit: 500,
				json: true
			});
			if(load.error){ return; }
			more = load.more;
			if (load.rows.length > 0) {
				lower_bound = load.rows.slice(-1).pop()['id'];
				if (load.more) {
					load.rows.pop();
				}
				types = types.concat(load.rows);
			}
		} while (more);
		TYPES_LIST = types;
		console.log('[daemons startTypesDaemon] LOADED TYPES:'.yellow, TYPES_LIST.length);
	} catch (e) {
		console.log('[daemons startTypesDaemon] CATCH:'.red, e);
	}
};

export const getTypeByType = (TYPE) => {
	let type = TYPES_LIST.filter(item => {
		return item.TYPE === TYPE;
	});
	if (type.length) { return type[0]; }
	return {};
};

export const getTypes = () => {
	return TYPES_LIST;
};