import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { AccountTab, ContractTab } from "./components";

import { makeApp } from "../../App";
import { clsx } from "../../library";
import { useAsync } from "../../hooks/useAsync";
import { getAccount, getContract } from "../../api";

import styles from "./Account.module.sass";

export const AccountPage = makeApp(() => {
  const [accountTab, setAccountTab] = useState(true)

  const { id } = useParams()
  const navigate = useNavigate()

  const [account] = useAsync(
    async () => id ? getAccount(id) : null, [id]
  );
  const [contract] = useAsync(
    async () => id ? getContract(id) : null, [id]
  );

  useEffect(() => {
    if (account !== null && !account.account) {
      navigate('/404')
    }
  }, [account])

  if (!account?.account) {
    return <></>
  }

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

      {accountTab
        ? <AccountTab account={account}/>
        :
        <ContractTab
          name={account.account.account_name}
          contract={contract}
        />
      }
    </div>
  )
})
