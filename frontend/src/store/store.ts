import { configureStore } from "@reduxjs/toolkit";

import modalContentReducer from '../pages/NFT/modalContent.slice'

export const store = configureStore({
  reducer: {
    modalContent: modalContentReducer
  },
})

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch
