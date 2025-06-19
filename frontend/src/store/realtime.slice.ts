import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface RealtimeState {
  transactionResponse: any;
  connected: boolean;
  connectionModalOpen: boolean;
}

const initialState: RealtimeState = {
  transactionResponse: null,
  connected: false,
  connectionModalOpen: false
};

export const RealtimeSlice = createSlice({
  name: 'realtime',
  initialState,
  reducers: {
    setTransactionResponse: (state, action: PayloadAction<any>) => {
      state.transactionResponse = action.payload;
    },
    clearTransactionResponse: (state) => {
      state.transactionResponse = null;
    },
    setConnected: (state, action: PayloadAction<boolean>) => {
      state.connected = action.payload;
    },
    setConnectionModalOpen: (state, action: PayloadAction<boolean>) => {
      state.connectionModalOpen = action.payload;
    },
  }
});

export const {
  setTransactionResponse,
  clearTransactionResponse,
  setConnected,
  setConnectionModalOpen
} = RealtimeSlice.actions;

export default RealtimeSlice.reducer;
