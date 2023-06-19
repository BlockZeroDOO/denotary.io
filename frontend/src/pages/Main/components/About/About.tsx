import React from "react";

import styles from "./About.module.sass";

export const About = () => {
  return (
    <div className={styles.container}>

      <div style={{ display: 'flex' }}>

        <div className={styles.chapter}>/ about blockchain</div>

        <div className={styles.info}>
          <h2 className={styles.title}>Global Force - Blockchain infrastructure for decentralized applications</h2>
          <p className={styles.text}>The Global Force blockchain has a high speed of operations that allows you to
            implement complex and resource-demanding applications with minimal delays. At the same time, blockchain
            provides unique opportunities in the field of digital ownership, monetization and application
            transparency.</p>
        </div>

      </div>
      <div className={styles.table}>

        <div className={styles.row}>
          <div className={styles.item}>
            <div className={styles.num}>01</div>
            high speed
          </div>
          <div className={styles.item}>
            developed infrastructure
            <div className={styles.num}>04</div>
          </div>
        </div>

        <div className={styles.line}/>

        <div className={styles.row}>
          <div className={styles.item}>
            <div className={styles.num}>02</div>
            safety
          </div>
          <div className={styles.item}>
            low fees
            <div className={styles.num}>05</div>
          </div>
        </div>

        <div className={styles.line}/>

        <div className={styles.row}>
          <div className={styles.item}>
            <div className={styles.num}>03</div>
            opportunities for investors
          </div>
          <div className={styles.item}>
            developer opportunities
            <div className={styles.num}>06</div>
          </div>
        </div>

        <div className={styles.line}/>

      </div>
    </div>
  )
}
