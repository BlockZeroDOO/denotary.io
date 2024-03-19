import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { IToken } from "../../api";

interface TokenState {
  token: IToken | null,
}

const initialState: TokenState = {
  token: null,
}

export const TokenSlice = createSlice({
  name: 'token',
  initialState,
  reducers: {
    setToken: (state, action: PayloadAction<IToken>) => {
      state.token = action.payload
    },
  }
})

export const { setToken } = TokenSlice.actions

export default TokenSlice.reducer
