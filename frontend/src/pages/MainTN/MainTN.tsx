import React from "react";

import { DetailedInfo, Stats, Button, Card } from "components";

import styles from "./MainTN.module.sass";

export const MainTNPage = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Build & Deploy</h1>

      <Card className={styles.content}>
        <div className={styles.info}>
          <DetailedInfo/>
          <Stats/>
        </div>

        <div className={styles.buttonWrap}><Button className={styles.button}>Add Files to Build</Button></div>
      </Card>
    </div>
  )
}
