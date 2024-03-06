import React from "react";
import { useSelector } from "react-redux";

import { Block, Card } from "../../../../../components";
import { RootState } from "../../../../../store/store";

import { DetailedInfo } from "./DetailedInfo";
import { Stats } from "./Stats";
import { Tokens } from "./Tokens";

import styles from "./Info.module.sass";

export const Info = () => {
  const account = useSelector((state: RootState) => state.account.account)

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
