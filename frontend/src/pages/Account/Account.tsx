import { useState } from "react";

import { AccountTab, ContractTab } from "./components";

import { makeApp } from "../../App";
import { clsx } from "../../library";

import styles from "./Account.module.sass";

export const AccountPage = makeApp(() => {
  const [accountTab, setAccountTab] = useState(true)

  return (
    <div className={styles.container}>
      <div className={styles.titleBox}>
        <span
          className={clsx(styles.title, [styles.active, accountTab])}
          onClick={() => setAccountTab(true)}
        >
          Account
        </span>
        <span
          className={clsx(styles.title, [styles.active, !accountTab])}
          onClick={() => setAccountTab(false)}
        >
          Contract
        </span>
      </div>

      {accountTab ? <AccountTab/> : <ContractTab/>}
    </div>
  )
})
