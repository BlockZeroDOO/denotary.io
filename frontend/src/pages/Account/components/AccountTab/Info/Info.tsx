import React from "react";

import { Block, Card, DetailedInfo, Stats } from "components";

import { Tokens } from "./Tokens";

import styles from "./Info.module.sass";

export const Info = () => {

  return (
    <Block>
      <Card className={styles.container}>
        <DetailedInfo/>
        <Stats/>
        <Tokens/>
      </Card>
    </Block>
  )
}
