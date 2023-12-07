import { configureStore } from "@reduxjs/toolkit";

import modalContentReducer from '../pages/NFT/modalContent.slice'
import NFTReducer from '../pages/NFT/NFT.slice'

export const store = configureStore({
  reducer: {
    modalContent: modalContentReducer,
    NFT: NFTReducer
  },
})

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch
