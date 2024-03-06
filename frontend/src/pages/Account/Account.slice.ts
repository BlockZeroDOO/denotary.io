import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { IAccount } from "../../api";

interface AccountState {
  account: IAccount | null,
}

const initialState: AccountState = {
  account: null
}

export const AccountSlice = createSlice({
  name: 'account',
  initialState,
  reducers: {
    setAccount: (state, action: PayloadAction<IAccount>) => {
      state.account = action.payload
    },
  }
})

export const { setAccount } = AccountSlice.actions

export default AccountSlice.reducer
