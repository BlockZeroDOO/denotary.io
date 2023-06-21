import React from "react";
import 'keen-slider/keen-slider.min.css'
import { useKeenSlider } from "keen-slider/react";

import styles from "./Wallet.module.sass";

import { Slider } from "./Slider";

export const Wallet = () => {
  return (
    <div>
      <div className={styles.content}>
        <div className={styles.chapter}>
          /wallet
        </div>
        <div className={styles.line}/>

        <div className={styles.title}>
          <span className={styles.blueTitle}>Convenient and secure</span> wallet for your blockchain experience
        </div>
        <div className={styles.text}>Our wallet provides a high level of security and convenience for transactions,
          asset exchange and connection with a fiat account. You can also participate in staking, create and exchange
          NFTs, and access various DApps.
        </div>
      </div>

      <Slider/>
    </div>
  )
}
