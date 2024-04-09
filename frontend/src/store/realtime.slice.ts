import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface RealtimeState {
  transactionResponse: any
  connected: boolean
}

const initialState: RealtimeState = {
  transactionResponse: null,
  connected: false
}

export const RealtimeSlice = createSlice({
  name: 'realtime',
  initialState,
  reducers: {
    setTransactionResponse: (state, action: PayloadAction<any>) => {
      state.transactionResponse = action.payload
    },
    setConnected: (state, action: PayloadAction<boolean>) => {
      state.connected = action.payload
    },
  }
})

export const { setTransactionResponse, setConnected } = RealtimeSlice.actions

export default RealtimeSlice.reducer;
