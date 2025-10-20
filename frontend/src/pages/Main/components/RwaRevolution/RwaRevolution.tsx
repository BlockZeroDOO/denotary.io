import React from "react";

import styles from "./RwaRevolution.module.sass";

import rwa1 from 'img/rwa1.png'
import rwa2 from 'img/rwa2.png'

export const RwaRevolution = () => {
  return (
    <div className={styles.container}>

      <div className={styles.wrapper}>
        <div className={styles.line} />
        <div className={styles.mainTitle}>THE RWA REVOLUTION</div>

        <div className={styles.cards}>
          <div className={styles.card}>
            <div className={styles.block}>
              <div className={styles.title}>
                Market Opportunity:
              </div>
              <div className={styles.img}>
                <img src={rwa1} alt="Market Opportunity" />
              </div>
            </div>

            <div className={styles.list}>
              <div className={styles.listItem}>
                <span className={styles.blueBite}>$16.1 Trillion</span> projected tokenized RWA market by 2030.
              </div>
              <div className={styles.listItem}>
                <span className={styles.blueBite}>330%+ CAGR</span> expected growth in tokenized real estate alone.
              </div>
              <div className={styles.listItem}>
                <span className={styles.blueBite}>$120+ Billion</span> current on-chain RWA value.
              </div>
              <div className={styles.listItem} style={{ paddingTop: 10 }}>
                Major institutions (BlackRock, JPMorgan, Fidelity) actively tokenizing
                assets.
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.block}>
              <div className={styles.title}>
                Why Block Producers Matter:
              </div>
              <div className={styles.img}>
                <img src={rwa2} alt="Market Opportunity" />
              </div>
            </div>

            <div style={{ fontSize: 18 }}>Block producers are the critical<br /> infrastructure layer that:</div>
            <div className={styles.list}>
              <div className={styles.listItem}>
                Validate and secure transactions for tokenized assets
              </div>
              <div className={styles.listItem}>
                Ensure 24/7 uptime for institutional-grade operations
              </div>
              <div className={styles.listItem}>
                Generate consistent revenue from network operations
              </div>
              <div className={styles.listItem} style={{ paddingTop: 10 }}>
                Provide governance rights in the ecosystem
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
