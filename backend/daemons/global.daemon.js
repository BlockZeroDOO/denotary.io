import colors from "colors";
import { api } from "../helpers/index.js";

let GLOBAL_INFO = [];

export const startGlobalDaemon = async () => {
  try {
    const globalInfo = await api('POST', 'chain', 'get_table_rows', {
		json: true,
		code: process.env.REACT_APP_SYSTEM_ACCOUNT,
		scope: process.env.REACT_APP_SYSTEM_ACCOUNT,
		table: "global",
		limit: 1
	});
    GLOBAL_INFO = globalInfo.rows[0];
  } catch (e) {
    console.log('[daemons startGlobalDaemon] CATCH:'.red, e.message);
  }
};

export const getGlobalInfo = () => {
	return GLOBAL_INFO;
};