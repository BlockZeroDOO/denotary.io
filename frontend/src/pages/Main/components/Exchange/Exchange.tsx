import React from "react";
import { useSelector } from "react-redux";

import { RootState } from "store";
import { clsx } from "library";

import styles from "./Exchange.module.sass";

export const Exchange = () => {
  const testnet = useSelector((state: RootState) => state.info.testnet)

  return (
    <div className={styles.container}>
      <div className={clsx(styles.chapter, [styles.chapterTN, testnet])}>/exchange</div>
      <div className={styles.line}/>

      <div className={styles.content}>
        <div className={styles.info}>
          <h2 className={styles.title}>a fast and flexible interface for asset exchange</h2>
          <p className={styles.text}>We have developed a decentralized exchange smart contract based on liquidity
            pools.</p>
        </div>

        <div className={styles.table}>
          <div className={styles.row} style={{ paddingTop: 5 }}>
            <span className={styles.num}>01</span>
            <h3 className={styles.rowTitle}>Free pooling</h3>
          </div>
          <div className={styles.row}>
            <span className={styles.num}>02</span>
            <h3 className={styles.rowTitle}>Instant transactions</h3>
          </div>
          <div className={styles.row}>
            <span className={styles.num}>03</span>
            <h3 className={styles.rowTitle}>Low trading fees</h3>
          </div>
          <div className={styles.row}>
            <span className={styles.num}>04</span>
            <h3 className={styles.rowTitle}>Security</h3>
          </div>
          <div className={styles.row}>
            <span className={styles.num}>05</span>
            <h3 className={styles.rowTitle}>Ease of use</h3>
            <p className={styles.rowTitleExtra}>(integration in wallet)</p>
          </div>
        </div>
      </div>


    </div>
  )
}
