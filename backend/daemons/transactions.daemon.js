import colors from "colors";
import { getNewBlockList } from './blocks.daemon.js'

let INITIAL_BLOCK = 0;
let TRANSACTION_LIST = [];

const checkTransaction = (transaction) => {
	if (typeof transaction.trx == "object"){
		if(transaction.trx.transaction.actions[0].name == 'setcode' || transaction.trx.packed_trx.toString().length > 30720){
			return false;
		}
		return true;
	}
	return false;
}

export const startTransactionsDaemon = async () => {
	const blocks = getNewBlockList();
	if (blocks.length && !INITIAL_BLOCK){
		INITIAL_BLOCK = blocks.pop().block_num;
	}
	blocks.forEach(function(item) {
		try {
			TRANSACTION_LIST = item.transactions.filter(checkTransaction).concat(TRANSACTION_LIST);
			TRANSACTION_LIST = TRANSACTION_LIST.slice(0, 30);
		} catch (e) {
			console.log('[daemons startTransactionsDaemon] CATCH:'.red, e.message, item);
		}
	});
}

export const getTransactionList = () => {
	return TRANSACTION_LIST;
}