import { getInfo, IInfo } from "api/getInfo";
import { Shared } from "library/Shared";

export const infoStorage = new Shared<IInfo>({
  blocks: [],
  producers: [],
  global: {},
  transactions: [],
  producer: '',
  last_block_number: 0,
  chain_hold: {},
  network_stats: {},
  market: {},
  network: ''
});

const sleep = (n = 0) => new Promise(r => setTimeout(r, n));

const updater = async () => {
  try {
    infoStorage.state = await getInfo();
    await sleep(1000);
    requestAnimationFrame(updater);
  } catch (e) {
    console.error(e);
    await sleep(1000);
    requestAnimationFrame(updater);
  }
};

updater();
