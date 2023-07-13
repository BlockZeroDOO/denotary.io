import React from "react";

import { IAccount } from "../../../../../api/getAccount";
import { formatDate } from "../../../../../library";

import styles from "./DetailedInfo.module.sass";

interface IDetailedInfo {
  account: IAccount | null
}

export const DetailedInfo = ({ account }: IDetailedInfo) => {
  const isProducer = !!account?.producer

  return (
    <div className={styles.container}>
      <div className={styles.item}><span className={styles.title}>Name</span>{account?.account.account_name}</div>
      <div className={styles.item}>
        <span className={styles.title}>Type</span>
        <div className={isProducer ? styles.typeProducer : styles.typeAccount}>
          {isProducer ? 'producer' : 'account'}
        </div>
      </div>
      <div className={styles.item}>
        <span className={styles.title}>Created time</span>
        {account && formatDate(account.account.created, 'yyyy-MM-dd H:mm')}
      </div>
      <div className={styles.item}>
        <span className={styles.title}>Balance</span>
        {account?.balance.total_balance} CFF
      </div>
      <div className={styles.item}>
        <span className={styles.title}>USD Value</span>
        {account?.balance.total_usd_value} $
      </div>
    </div>
  )
}
