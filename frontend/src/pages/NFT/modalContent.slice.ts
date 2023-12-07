import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface modalContentState {
  collection: string,
  mdata: string,
  account: string
}

const initialState: modalContentState = {
  collection: '',
  mdata: '',
  account: ''
}

export const modalContentSlice = createSlice({
  name: 'modalContent',
  initialState,
  reducers: {
    setCollection: (state, action: PayloadAction<string>) => {
      state.collection = action.payload
    },
    setMdata: (state, action: PayloadAction<string>) => {
      state.mdata = action.payload
    },
    setAccount: (state, action: PayloadAction<string>) => {
      state.account = action.payload
    },
  },
})

export const { setCollection, setMdata, setAccount } = modalContentSlice.actions

export default modalContentSlice.reducer
