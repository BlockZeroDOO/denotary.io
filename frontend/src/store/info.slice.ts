import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IInfo } from "api/getInfo";

interface InfoState {
  info: IInfo | null
}

const initialState: InfoState = {
  info: null
}

export const InfoSlice = createSlice({
  name: 'info',
  initialState,
  reducers: {
    setInfo: (state, action: PayloadAction<IInfo>) => {
      state.info = action.payload
    },
  }
})

export const { setInfo } = InfoSlice.actions

export default InfoSlice.reducer;
