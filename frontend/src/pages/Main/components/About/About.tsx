import React from "react";

import { clsx } from "library";

import styles from "./About.module.sass";

export const About = () => {
  return (
    <div className={styles.container}>

      <div className={styles.wrapper}>
        <div className={styles.textBlock}>
          <h2 className={styles.title}><strong>Global Force</strong>
            <span
              style={{
                fontWeight: 300,
                textTransform: "none"
              }}
            > — Blockchain infrastructure for decentralized applications</span></h2>
          <p className={styles.text}>{`The Global Force blockchain has a high speed of operations that allows you 
          to implement complex and resource-demanding applications with minimal
          delays. At the same time, blockchain provides unique opportunities in the
          field of digital ownership, monetization and application transparency.`}</p>
        </div>

        <div className={styles.table}>

          <div className={styles.tableBlock}>
            <div className={styles.row}>
              <div className={styles.num}>01</div>
              <div className={styles.rowText}>High speed</div>
            </div>
            <div className={styles.row}>
              <div className={styles.num}>02</div>
              <div className={styles.rowText}>Comfortable</div>
            </div>
            <div className={styles.row}>
              <div className={styles.num}>03</div>
              <div className={styles.rowText}>Safety</div>
            </div>
            <div className={styles.row}>
              <div className={styles.num}>04</div>
              <div className={styles.rowText}>eco-friendly</div>
            </div>
            <div className={styles.row}>
              <div className={styles.num}>05</div>
              <div className={styles.rowText}>Opportunities for investors</div>
            </div>
            <div className={styles.row}>
              <div className={styles.num}>06</div>
              <div className={styles.rowText}>Developed infrastructure</div>
            </div>
            <div className={styles.row}>
              <div className={styles.num}>07</div>
              <div className={styles.rowText}>Low fees</div>
            </div>
            <div className={styles.row}>
              <div className={styles.num}>08</div>
              <div className={styles.rowText}>Developer Opportunities</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
