import colors from "colors";
import { getNewBlockList } from './blocks.daemon.js';
import { getPriceContract } from './prices.daemon.js';
import { getTypeByType } from './types.daemon.js';

let INITIAL_BLOCK = 0;
let TRANSACTION_LIST = [];
let TRANSACTION_MAX = 0;

const checkTransaction = (transaction) => {
	if (typeof transaction.trx == "object"){
		if(transaction.trx.transaction.actions[0].name != 'setcode' && transaction.trx.transaction.actions[0].name != 'setabi'){
			return true;
		}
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
			var newTrxCount = 0;
			TRANSACTION_LIST = item.transactions.filter(checkTransaction).concat(TRANSACTION_LIST);
			TRANSACTION_LIST.forEach((trx) => {
				try{
					newTrxCount += trx.trx.transaction.actions.length;
					trx.trx.transaction.actions.forEach((action) => {
						if(action.name == 'swapped' && getPriceContract(action.account).contract ){
							var main = getTypeByType('GF');
							var swap = getTypeByType(action.data.network);
							if(main.TYPE && swap.TYPE == action.data.network){
								action.data.to = swap.ADDRESS + action.data.to;
								action.data.swapout = main.EXPLORER + action.data.swapout;
								action.data.trxid = swap.EXPLORER + action.data.trxid;
							}
						}
						return action;
					});
				}catch(e){}
				return trx;
			});
			TRANSACTION_LIST = TRANSACTION_LIST.slice(0, 30);
			if(newTrxCount > TRANSACTION_MAX){
				TRANSACTION_MAX = newTrxCount;
			}
		} catch (e) {
			console.log('[daemons startTransactionsDaemon] CATCH:'.red, e.message, item);
		}
	});
}

export const getTransactionList = () => {
	return TRANSACTION_LIST;
}

export const getTransactionMax = () => {
	return TRANSACTION_MAX;
}