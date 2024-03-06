import React, { useState } from "react";
import { useSelector } from "react-redux";

import { Block, Card, ObjectViewer } from "../../../../../components";
import { clsx } from "../../../../../library";
import { RootState } from "../../../../../store/store";

import styles from "./Permissions.module.sass";

export const Permissions = () => {
  const [openData, setOpenData] = useState(false)
  const [openPermissions, setOpenPermissions] = useState(false)

  const account = useSelector((state: RootState) => state.account.account)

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
            Account Permissions ({account?.account.permissions.length})
          </div>

          <ObjectViewer
            defaultOpen='open'
            data={account?.account.permissions}
            className={clsx(styles.object, [styles.objOpen, openPermissions])}
          />
        </div>
      </Card>
    </Block>
  )
}
