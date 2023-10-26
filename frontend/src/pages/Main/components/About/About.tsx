import React from "react";

import { clsx } from "../../../../library";

import styles from "./About.module.sass";

export const About = () => {
  return (
    <div className={styles.container}>

      <div className={styles.textBlock}>
        <div className={styles.chapter}>/ about blockchain</div>
        <div className={styles.lineChapter}/>
        <div className={styles.info}>
          <h2 className={styles.title}>Global Force - Blockchain infrastructure for decentralized applications</h2>
          <p className={styles.text}>The Global Force blockchain has a high speed of operations that allows you to
            implement complex and resource-demanding applications with minimal delays. At the same time, blockchain
            provides unique opportunities in the field of digital ownership, monetization and application
            transparency.</p>
        </div>
      </div>

      <div className={styles.table}>

        <div className={styles.tableBlock}>
          <div className={styles.row}>
            <div className={styles.num}>01</div>
            <div className={styles.rowText}>High speed</div>
            <div className={styles.line}/>
          </div>
          <div className={styles.row}>
            <div className={styles.num}>02</div>
            <div className={styles.rowText}>Comfortable</div>
            <div className={styles.line}/>
          </div>
          <div className={styles.row}>
            <div className={styles.num}>03</div>
            <div className={styles.rowText}>Safety</div>
            <div className={styles.line}/>
          </div>
          <div className={styles.row}>
            <div className={styles.num}>04</div>
            <div className={styles.rowText}>eco-friendly</div>
            <div className={styles.line}/>
          </div>
        </div>

        <div className={styles.tableBlock}>
          <div className={clsx(styles.row, styles.rightRow)}>
            <div className={styles.num}>05</div>
            <div className={styles.rowText}>Opportunities for investors</div>
            <div className={styles.line}/>
          </div>
          <div className={clsx(styles.row, styles.rightRow)}>
            <div className={styles.num}>06</div>
            <div className={styles.rowText}>Developed infrastructure</div>
            <div className={styles.line}/>
          </div>
          <div className={clsx(styles.row, styles.rightRow)}>
            <div className={styles.num}>07</div>
            <div className={styles.rowText}>Low fees</div>
            <div className={styles.line}/>
          </div>
          <div className={clsx(styles.row, styles.rightRow)}>
            <div className={styles.num}>08</div>
            <div className={styles.rowText}>Developer Opportunities</div>
            <div className={styles.line}/>
          </div>
        </div>

      </div>

    </div>
  )
}
