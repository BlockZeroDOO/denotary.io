import { RootState, store } from "store";
import { HISTORY_MAINNET, HISTORY_TESTNET } from "constants/urls";

export const getHistoryApiBaseUrl = (): string => {
  const state: RootState = store.getState();
  return state.info.testnet
    ? HISTORY_TESTNET
    : HISTORY_MAINNET
};
