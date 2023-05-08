import { prices } from "../helpers/index.js";

let price = [];
export const startPriceDaemon = async () => {
  try {
    price = await prices();
  } catch (e) {
    console.log('[server/daemons startPriceDaemon] CATCH: ', e.message);
  }
};

export const getPrice = () => {
  return price;
};
