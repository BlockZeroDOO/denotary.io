import { useParams } from "react-router-dom";

import { Address, Info, Permissions, ProducerInfo, Actions } from "./components";

import { makeApp } from "../../App";
import { useAsync } from "../../hooks/useAsync";
import { getAccount } from "../../api";

import styles from "./Account.module.sass";

export const AccountPage = makeApp(() => {
  const { id } = useParams()

  const [account, isLoading, error] = useAsync(async () => (
    id ? getAccount(id) : null
  ), [id]);

  // console.log('account', account)
  // console.log('isLoading', isLoading)
  // console.log('error', error)

  return (
    <div className={styles.container}>
      <Info account={account}/>
      <Address address={account?.address}/>
      <Permissions account={account?.account}/>
      {account?.producer && <ProducerInfo account={account}/>}
      <Actions/>
    </div>
  )
})
