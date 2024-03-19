import React from "react";

import { Block, Card } from "../../../../../components";

import { DetailedInfo } from "./DetailedInfo";
import { Stats } from "./Stats";
import { Tokens } from "./Tokens";

import styles from "./Info.module.sass";

export const Info = () => {

  return (
    <Block>
      <Card className={styles.container}>
        <DetailedInfo/>
        {/*<Stats accountDetailed={account.account}/>*/}
        <Tokens/>
      </Card>
    </Block>
  )
}
