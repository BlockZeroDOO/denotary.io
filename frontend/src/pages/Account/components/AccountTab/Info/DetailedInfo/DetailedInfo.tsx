import React from "react";

import { IAccount } from "../../../../../../api";
import { formatDate } from "../../../../../../library";
import { Tag, TagColor } from "../../../../../../components";

import styles from "./DetailedInfo.module.sass";

interface IDetailedInfo {
  account: IAccount
}

export const DetailedInfo = ({ account }: IDetailedInfo) => {
  const isProducer = !!account.producer

  return (
    <div className={styles.container}>
      <div className={styles.item}>
        <span className={styles.title}>Name</span>
        {account.account.account_name}
      </div>

      <div className={styles.item}>
        <span className={styles.title}>Type</span>
        <Tag color={isProducer ? TagColor.Red : TagColor.Green} value={isProducer ? 'producer' : 'account'}/>
      </div>

      <div className={styles.item}>
        <span className={styles.title}>Created time</span>
        {formatDate(account.account.created, 'yyyy-MM-dd H:mm')}
      </div>

      <div className={styles.item}>
        <span className={styles.title}>Balance</span>
        {account.balance.total_balance}
      </div>

      <div className={styles.item}>
        <span className={styles.title}>USD Value</span>
        {account.balance.total_usd_value} $
      </div>
    </div>
  )
}
