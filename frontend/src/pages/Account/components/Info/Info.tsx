import React from "react";

import { DetailedInfo } from "./DetailedInfo";
import { Stats } from "./Stats";
import { Tokens } from "./Tokens";

import { Block, Card } from "../../../../components";
import { IAccount } from "../../../../api/getAccount";

import styles from "./Info.module.sass";

interface IInfo {
  account: IAccount | null
}

export const Info = ({ account }: IInfo) => {
  return (
    <Block title='Account'>
      <Card className={styles.container}>
        <DetailedInfo account={account}/>
        <Stats accountDetailed={account?.account}/>
        <Tokens/>
      </Card>
    </Block>
  )
}
