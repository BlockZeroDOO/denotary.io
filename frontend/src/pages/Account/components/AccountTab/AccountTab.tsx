import React from "react";

import { Info } from "./Info";
import { Address } from "./Address";
import { Permissions } from "./Permissions";
import { ProducerInfo } from "./ProducerInfo";
import { Actions } from "./Actions";

import { IAccount } from "../../../../api";

import styles from "./AccountTab.module.sass";

interface IAccountTab {
  account: IAccount
}

export const AccountTab = ({ account }: IAccountTab) => {
  return (
    <div className={styles.container}>
      <Info account={account}/>
      {account.address && <Address address={account.address}/>}
      <Permissions account={account.account}/>
      {account.producer && <ProducerInfo account={account}/>}
      <Actions/>
    </div>
  )
}
