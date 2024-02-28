import { getInfo, IInfo } from "api/getInfo";
import { Shared } from "library/Shared";

export const infoStorage = new Shared<IInfo>({
  market: {},
  network_stats: {},
  chain_hold: {},
  network: '',
  last_block_number: 0,
  producer: '',
  transactions: [],
  producers: [],
  network_config: {},
  blocks: []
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
