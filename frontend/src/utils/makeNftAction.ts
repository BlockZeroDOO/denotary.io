import { useContext } from "react";
import { useSelector } from "react-redux";

import { WSContext } from "../App";
import { RootState } from "../store/store";
import { IResult } from "../api";

interface IMakeNftAction {
  account: string,
  action: string,
  actionData: any,
  sendCommand: any,
  session: string,
  NFT: IResult
}

export const makeNftAction = (
  {
    account,
    action,
    actionData,
    sendCommand,
    session,
    NFT
  }: IMakeNftAction) => {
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
      console.log('nft with tId', NFT?.tid, 'burned')
      // navigate(`account/${NFT?.towner}/`)
    }
  }

}
