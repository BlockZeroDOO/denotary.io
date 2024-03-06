import React from "react";
import { useSelector } from "react-redux";

import { RootState } from "../../../../store/store";

import { Info } from "./Info";
import { Address } from "./Address";
import { Permissions } from "./Permissions";
import { ProducerInfo } from "./ProducerInfo";
import { Actions } from "./Actions";

import styles from "./AccountTab.module.sass";

export const AccountTab = () => {
  const account = useSelector((state: RootState) => state.account.account)

  return (
    <div className={styles.container}>
      <Info/>
      {account?.address && <Address/>}
      <Permissions/>
      {account?.producer && <ProducerInfo/>}
      <Actions/>
    </div>
  )
}
