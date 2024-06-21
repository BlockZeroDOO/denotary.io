import React from "react";
import { useSelector } from "react-redux";

import { RootState } from "store";
import { clsx } from "library";
import { Tag, TagColor } from "components";
import { ReactComponent as RAMIcon } from 'icons/RAMIcon.svg'
import { ReactComponent as CPUIcon } from 'icons/CPUIcon.svg'
import { ReactComponent as NETIcon } from 'icons/NETIcon.svg'

import styles from "./Stats.module.sass";

export const Stats = () => {
  const account = useSelector((state: RootState) => state.account.account)

  return (
    <div className={styles.container}>
      <div className={styles.statBox}>
        <div className={clsx(styles.box, styles.mainTitle)}>
          <p>BILLED</p>
          <p>USE</p>
          <p>FREE</p>
        </div>

        <div className={styles.stat}>
          <div className={clsx(styles.box, styles.title)}>
            <p>BILLED</p>
            <p>USE</p>
            <p>FREE</p>
          </div>

          <div className={styles.content}>
            <div className={styles.iconWrap}>
              <RAMIcon className={styles.icon}/>
            </div>

            {account?.account?.billed_resources?.ram !== -1 ?
              <div className={styles.box}>
                <p>{account?.account?.billed_resources?.ram}</p>
                <p>{account?.account?.use_ram}</p>
                <p>{account?.resource_free?.ram}</p>
              </div>
              : <div className={styles.box}>
                <Tag color={TagColor.Green} value={'unlimited'}/>
              </div>
            }
          </div>
        </div>

        <div className={styles.line}/>

        <div className={styles.stat}>
          <div className={clsx(styles.box, styles.title)}>
            <p>BILLED</p>
            <p>USE</p>
            <p>FREE</p>
          </div>

          <div className={styles.content}>
            <div className={styles.iconWrap}>
              <CPUIcon className={styles.icon}/>
            </div>

            {account?.account?.billed_resources?.cpu !== -1 ?
              <div className={styles.box}>
                <p>{account?.account?.billed_resources?.cpu}</p>
                <p>{account?.account?.use_cpu}</p>
                <p>{account?.resource_free.cpu}</p>
              </div>
              : <div className={styles.box}>
                <Tag color={TagColor.Green} value={'unlimited'}/>
              </div>
            }
          </div>
        </div>

        <div className={styles.line}/>

        <div className={styles.stat}>
          <div className={clsx(styles.content, styles.net)}>
            <div className={styles.iconWrap}>
              <NETIcon className={styles.icon}/>
            </div>

            {account?.account?.billed_resources?.net !== -1 ?
              <div className={styles.box}>
                <p>{account?.account?.billed_resources?.net}</p>
                <p>{account?.account?.use_net}</p>
                <p>{account?.resource_free.net}</p>
              </div>
              : <div className={styles.box}>
                <Tag color={TagColor.Green} value={'unlimited'}/>
              </div>
            }
          </div>
        </div>
      </div>

      <div className={styles.price}>
        <p>Price</p>
        <p>{account?.resource_cost.ram_fee} GFT per Bite</p>
        <p>{account?.resource_cost.cpu_fee} GFT per MS</p>
        <p>{account?.resource_cost.net_fee} GFT per Bite</p>
      </div>
    </div>
  )
}
