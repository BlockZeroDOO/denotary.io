import React from "react";

import styles from "./ExecSummary.module.sass";

export const ExecSummary = () => {
  return (
    <div className={styles.container}>

      <div className={styles.wrapper}>
        <div className={styles.titleBlock}>
          <h2 className={styles.title}></h2>
        </div>

        <div className={styles.descriptionBlock}>
          <div className={styles.strongTitle}>Global Force is pioneering the intersection of blockchain technology and Real World Assets (RWA),</div>
          oﬀering institutional-grade block producer infrastructure that powers the future of tokenized assets.
          <div className={styles.strongTitle}>Investment Opportunity:</div>
          Early-stage block producer positions with tier-based pricing oﬀering up to 60% discount on standard pricing.
          <div className={styles.strongTitle}>Market Timing:</div>
          Position yourself at the forefront of the $16+ trillion RWA
          tokenization opportunity.
        </div>
      </div>
    </div>
  )
}
