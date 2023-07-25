import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { Address, Info, Permissions, ProducerInfo, Actions } from "./components";

import { makeApp } from "../../App";
import { useAsync } from "../../hooks/useAsync";
import { getAccount } from "../../api";

import styles from "./Account.module.sass";

export const AccountPage = makeApp(() => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [account, isLoading, error] = useAsync(
    async () => id ? getAccount(id) : null, [id]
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
      <Info account={account}/>
      <Address address={account.address}/>
      <Permissions account={account.account}/>
      {account.producer && <ProducerInfo account={account}/>}
      <Actions/>
    </div>
  )
})
