import { configureStore } from "@reduxjs/toolkit";

import NFTReducer from '../pages/NFT/NFT.slice'
import AccountReducer from '../pages/Account/Account.slice'
import TokenReducer from '../pages/Token/Token.slice'
import RealtimeReducer from './realtime.slice'
import InfoReducer from './info.slice'

export const store = configureStore({
  reducer: {
    NFT: NFTReducer,
    account: AccountReducer,
    token: TokenReducer,
    realtime: RealtimeReducer,
    info: InfoReducer
  },
})

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch
