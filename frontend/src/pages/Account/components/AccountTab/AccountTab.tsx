import React from "react";
import { useSelector } from "react-redux";

import { RootState } from "store";

import { Info } from "./Info";
import { Address } from "./Address";
import { Permissions } from "./Permissions";
import { ProducerInfo } from "./ProducerInfo";
import { Actions } from "./Actions";

import styles from "./AccountTab.module.sass";

export const AccountTab = () => {
  const account = useSelector((state: RootState) => state.account.account)
  const testnet = useSelector((state: RootState) => state.info.testnet)

  return (
    <div className={styles.container}>
      <Info/>
      {!testnet && account?.address && <Address/>}
      <Permissions/>
      {account?.producer && <ProducerInfo/>}
      <Actions/>
    </div>
  )
}
