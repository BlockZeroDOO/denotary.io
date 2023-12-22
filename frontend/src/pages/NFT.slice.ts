import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { IResult as NFT } from "../api";

type ModalType = 'Editing' | 'I:data' | 'M:data' | 'Sale' | 'Stake' | 'Transfer' | 'Error'

export interface NFTState {
  nft: NFT | null,
  modal: boolean,
  modalType: ModalType
}

interface MakeAction {
  account: string,
  
}

const initialState: NFTState = {
  nft: null,
  modal: false,
  modalType: 'Editing'
}

export const NFTSlice = createSlice({
  name: 'NFT',
  initialState,
  reducers: {
    setNft: (state, action: PayloadAction<NFT>) => {
      state.nft = action.payload
    },
    showModal: (state) => {
      state.modal = true
    },
    hideModal: (state) => {
      state.modal = false
    },
    setModalType: (state, action: PayloadAction<ModalType>) => {
      state.modalType = action.payload
    },
    makeAction: (state, action: PayloadAction) => {
      if (session) {
        const data = {
          req: true,
          session,
          action: 'transaction',
          data: {
            account,
            name: action,
            data: actionData
          }
        };
        sendCommand(data)

        if (action === 'burnnft') {
          console.log('nft with tId', state.nft?.tid, 'burned')
          // navigate(`account/${NFT?.towner}/`)
        }
      }
    }
  }
})

export const { setNft, showModal, hideModal, setModalType } = NFTSlice.actions

export default NFTSlice.reducer
