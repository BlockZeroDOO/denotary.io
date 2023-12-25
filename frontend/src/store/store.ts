import { configureStore } from "@reduxjs/toolkit";

import NFTReducer from '../pages/NFT/NFT.slice'

export const store = configureStore({
  reducer: {
    NFT: NFTReducer
  },
})

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch
