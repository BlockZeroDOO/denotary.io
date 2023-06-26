import React from "react";

import { Slider } from "./Slider";

import styles from "./Bridges.module.sass";

export const Bridges = () => {
  return (
    <div className={styles.container}>
      <div className={styles.chapter}>/ internetwork bridges</div>
      <div className={styles.line}/>
      <h2 className={styles.title}>Ensuring <span className={styles.blueTitle}>secure and fast</span><br/>interaction
        between blockchains</h2>
      <p className={styles.text}>Our inter-network bridges represent a single standard for operations between different
        blockchains, providing high speed, reliability and security of interaction between them</p>

      <Slider/>
    </div>
  )
}
