import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IResult as NFT } from "../../api";

export interface NFTState {
  nft: NFT | null
}

const initialState: NFTState = {
  nft: null
}

export const NFTSlice = createSlice({
  name: 'NFT',
  initialState,
  reducers: {
    setNft: (state, action: PayloadAction<NFT>) => {
      state.nft = action.payload
    },
  }
})

export default NFTSlice.reducer
