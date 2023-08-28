import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { AccountTab, ContractTab } from "./components";

import { makeApp } from "../../App";
import { clsx } from "../../library";
import { getAccount } from "../../api";
import { IAccount } from "../../api/getAccount";

import styles from "./Account.module.sass";

export const AccountPage = makeApp(() => {
  const [accountTab, setAccountTab] = useState(true)
  const [account, setAccount] = useState<IAccount>()

  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    if (id) {
      getAccount(id)
        .then((response) => {
          setAccount(response)
        })
    }
  }, [])

  useEffect(() => {
    if (account && !account.account) {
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
        {account.contract.tables
          &&
            <span
                className={clsx(styles.title, [styles.active, !accountTab])}
                onClick={() => setAccountTab(false)}
            >
              Contract
            </span>
        }
      </div>

      {accountTab
        ? <AccountTab account={account}/>
        : <ContractTab contract={account.contract} name={account.account.account_name}/>
      }
    </div>
  )
})
