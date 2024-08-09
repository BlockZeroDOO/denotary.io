import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { IInfo } from "api";

interface InfoState {
  info: IInfo | null,
  testnet: boolean
}

const initialState: InfoState = {
  info: null,
  testnet: false
}

export const InfoSlice = createSlice({
  name: 'info',
  initialState,
  reducers: {
    setInfo: (state, action: PayloadAction<IInfo>) => {
      state.info = action.payload
      state.testnet = action.payload.network === 'testnet'
    },
  }
})

export const { setInfo } = InfoSlice.actions

export default InfoSlice.reducer;
