import React from "react";
import { useNavigate } from "react-router-dom";

import { Block, Tag, TagColor } from "../../../../components";
import { clsx } from "../../../../library";
import { IAccount } from "../../../../api/getAccount";

import styles from "./ProducerInfo.module.sass";

interface IProducerInfo {
  account: IAccount
}

export const ProducerInfo = ({ account }: IProducerInfo) => {
  const navigate = useNavigate()

  return (
    <Block title="producer info">
      <div className={styles.summary}>
        <div className={styles.table}>
          <div className={styles.row}>
            <p className={styles.text}>Status</p>
            <p className={styles.text}>
              <Tag
                color={account.producer?.is_active ? TagColor.Green : TagColor.Red}
                value={account.producer?.is_active ? 'Active' : 'Not active'}
              />
            </p>
          </div>

          <div className={styles.row}>
            <p className={styles.text}>Position</p>
            <p className={styles.text}>#{account.producer?.position}</p>
          </div>

          <div className={styles.row}>
            <p className={styles.text}>Votes</p>
            <p className={styles.text}>{account.producer?.total_votes.toFixed(0)}</p>
          </div>

          <div className={styles.row}>
            <p className={styles.text}>Rate</p>
            <p className={styles.text}>{account?.producer?.rate.toFixed(4)}%</p>
          </div>

          <div className={styles.row}>
            <p className={styles.text}>Public Key</p>
            <p className={styles.text}>{account?.producer?.producer_key}</p>
          </div>

          <div className={styles.row}>
            <p className={styles.text}>Voted By</p>
            <p className={clsx(styles.text, styles.voted)}>
              {account.account.voter_info.votedBy?.map((voted, index) =>
                <a
                  onClick={() => navigate(`/account/${voted}`)}
                  className={styles.link} key={index}
                >
                  {voted}
                </a>
              )}
            </p>
          </div>
        </div>
      </div>
    </Block>
  )
}
