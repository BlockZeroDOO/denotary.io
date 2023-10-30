import React from "react";

import tokenIcon from "../../../../assets/icons/tokenIcon.png";
import { Button } from "../../../../components";

import styles from "./Actions.module.sass";

export const Actions = () => {
  return (
    <div className={styles.container}>
      <div className={styles.timerBox}>
        <p>timer freeze</p>
        <p>timer burn</p>
      </div>

      <p className={styles.priceTitle}>Current price</p>

      <div className={styles.priceBox}>
        <img src={tokenIcon} alt='token' className={styles.token}/>
        <p className={styles.price}>0,025 ETH</p>
      </div>

      <div className={styles.actions}>
        <Button className={styles.button}>stake</Button>
        <Button className={styles.button}>transfer</Button>
        <Button className={styles.button}>sale</Button>
      </div>
    </div>
  )
}
