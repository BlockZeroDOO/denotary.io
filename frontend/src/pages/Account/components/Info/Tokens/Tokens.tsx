import React from "react";

import { ReactComponent as TokenIcon } from '../../../../../assets/icons/tokenIcon.svg'

import styles from "./Tokens.module.sass";

export const Tokens = () => {
  return (
    <div className={styles.container}>
      <p>Account tokens</p>

      <div className={styles.tokenContainer}>

        <div className={styles.token}>
          <TokenIcon className={styles.icon}/>
          <div className={styles.textBox}>
            eosio.token
            <span className={styles.value}>70 CFF</span>
          </div>
        </div>

        <div className={styles.token}>
          <TokenIcon className={styles.icon}/>
          <div className={styles.textBox}>
            alldrops.air
            <span className={styles.value}>2908 AIR</span>
          </div>
        </div>

        <div className={styles.token}>
          <TokenIcon className={styles.icon}/>
          <div className={styles.textBox}>
            imgmarketorg
            <span className={styles.value}>60 IMG</span>
          </div>
        </div>

        <div className={styles.token}>
          <TokenIcon className={styles.icon}/>
          <div className={styles.textBox}>
            swap.cht
            <span className={styles.value}>60 CHTC</span>
          </div>
        </div>

      </div>
    </div>
  )
}
