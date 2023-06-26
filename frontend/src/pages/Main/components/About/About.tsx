import React from "react";

import { Button, Card } from "../../../../components";
import { ReactComponent as StarIcon } from "../../../../assets/icons/starIcon.svg";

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
          <div>
            <div>01</div>
            high speed
          </div>
          <div>developed infrastructure
            <div>04</div>
          </div>
        </div>

        <div className={styles.line}/>

        <div className={styles.row}>
          <div>
            <div>02</div>
            safety
          </div>
          <div>low fees
            <div>05</div>
          </div>
        </div>

        <div className={styles.line}/>

        <div className={styles.row}>
          <div>
            <div>03</div>
            opportunities for investors
          </div>
          <div>developer opportunities
            <div>06</div>
          </div>
        </div>

        <div className={styles.line}/>

      </div>
    </div>
  )
}
