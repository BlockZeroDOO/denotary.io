import React from "react";

import { Block } from "../../../../../components";
import { ReactComponent as AddressIcon } from '../../../../../assets/icons/blockIcon.svg'
import { IAddress } from "../../../../../api/getAccount";

import styles from "./Address.module.sass";

interface IAddressProps {
  address: IAddress | undefined
}

export const Address = ({ address }: IAddressProps) => {
  return (
    <Block title='Account Address'>
      <div className={styles.container}>

        {address && address.address.map((address, index) =>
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
