import React from "react";

import { Block } from "../../../../components";
import { ReactComponent as AddressIcon } from '../../../../assets/icons/blockIcon.svg'

import styles from "./Address.module.sass";

export const Address = () => {
  return (
    <Block title='Account Address'>
      <div className={styles.container}>

        <div className={styles.address}>
          <div className={styles.iconWrap}>
            <AddressIcon className={styles.icon}/>
          </div>

          <div className={styles.text}>
            TRON TRX
            <span className={styles.key}>TCib9TWpJzwmc4CEnA2t1MH5QP5gEGmBkj</span>
          </div>
        </div>

        <div className={styles.address}>
          <div className={styles.iconWrap}>
            <AddressIcon className={styles.icon}/>
          </div>

          <div className={styles.text}>
            TRON TRX
            <span className={styles.key}>TCib9TWpJzwmc4CEnA2t1MH5QP5gEGmBkj</span>
          </div>
        </div>

        <div className={styles.address}>
          <div className={styles.iconWrap}>
            <AddressIcon className={styles.icon}/>
          </div>

          <div className={styles.text}>
            TRON TRX
            <span className={styles.key}>TCib9TWpJzwmc4CEnA2t1MH5QP5gEGmBkj</span>
          </div>
        </div>

      </div>
    </Block>
  )
}
