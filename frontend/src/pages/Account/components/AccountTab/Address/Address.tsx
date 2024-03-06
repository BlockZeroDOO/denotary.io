import React from "react";
import { useSelector } from "react-redux";

import { Block } from "../../../../../components";
import { ReactComponent as AddressIcon } from '../../../../../assets/icons/blockIcon.svg'
import { RootState } from "../../../../../store/store";

import styles from "./Address.module.sass";

export const Address = () => {
  const account = useSelector((state: RootState) => state.account.account)

  const emptyAddress = account?.address && Object.keys(account?.address).length === 0

  return (
    <Block title='Account Address'>
      <div className={styles.container}>

        {!emptyAddress && account?.address && account?.address.address.map((address, index) =>
          <div className={styles.address} key={index}>
            <div className={styles.iconWrap}>
              <AddressIcon className={styles.icon}/>
            </div>

            <div className={styles.text}>
              <span className={styles.title}>{address.network} {address.type}</span>
              <span className={styles.key}>{address.address}</span>
            </div>
          </div>
        )}

      </div>
    </Block>
  )
}
