import React, { useState } from "react";

import { Block, Card, ObjectViewer } from "../../../../components";
import { IAccountDetailed } from "../../../../api/getAccount";
import { clsx } from "../../../../library";

import styles from "./Permissions.module.sass";

interface IPermissions {
  account: IAccountDetailed | undefined
}

export const Permissions = ({ account }: IPermissions) => {
  const [openData, setOpenData] = useState(false)
  const [openPermissions, setOpenPermissions] = useState(false)

  return (
    <Block title='account permissions'>
      <Card className={styles.container}>

        <div className={styles.item}>
          <div
            className={clsx(styles.title, [styles.open, openData])}
            onClick={() => setOpenData(!openData)}
          >
            <span className={styles.vector}/>
            Account Raw Data
          </div>

          <ObjectViewer
            defaultOpen='open'
            data={account}
            className={clsx(styles.object, [styles.objOpen, openData])}
          />
        </div>

        <div className={styles.item}>
          <div
            className={clsx(styles.title, [styles.open, openPermissions])}
            onClick={() => setOpenPermissions(!openPermissions)}
          >
            <span className={styles.vector}/>
            Account Permissions ({account?.permissions.length})
          </div>

          <ObjectViewer
            defaultOpen='open'
            data={account?.permissions}
            className={clsx(styles.object, [styles.objOpen, openPermissions])}
          />
        </div>
      </Card>
    </Block>
  )
}
