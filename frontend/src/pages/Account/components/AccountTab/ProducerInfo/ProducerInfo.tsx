import React from "react";
import { useSelector } from "react-redux";

import { Block, Tag, TagColor } from "../../../../../components";
import { RootState } from "../../../../../store/store";

import styles from "./ProducerInfo.module.sass";

export const ProducerInfo = () => {
  const account = useSelector((state: RootState) => state.account.account)

  return (
    <Block title="producer info">
      <div className={styles.summary}>
        <div className={styles.table}>
          <div className={styles.row}>
            <p className={styles.text}>Status</p>
            <p className={styles.text}>
              <Tag
                color={account?.producer?.is_active ? TagColor.Green : TagColor.Red}
                value={account?.producer?.is_active ? 'Active' : 'Not active'}
              />
            </p>
          </div>

          <div className={styles.row}>
            <p className={styles.text}>Rate</p>
            <p className={styles.text}>{account?.producer?.unclaimed}</p>
          </div>

          <div className={styles.row}>
            <p className={styles.text}>Public Key</p>
            <p className={styles.text}>*******</p>
          </div>

          {/*<div className={styles.row}>*/}
          {/*  <p className={styles.text}>Voted By</p>*/}
          {/*  <p className={clsx(styles.text, styles.voted)}>*/}
          {/*    {account.account.voter_info.votedBy?.map((voted, index) =>*/}
          {/*      <a*/}
          {/*        href={`/account/${voted}/`}*/}
          {/*        className={styles.link} key={index}*/}
          {/*      >*/}
          {/*        {voted}*/}
          {/*      </a>*/}
          {/*    )}*/}
          {/*  </p>*/}
          {/*</div>*/}
        </div>
      </div>
    </Block>
  )
}
