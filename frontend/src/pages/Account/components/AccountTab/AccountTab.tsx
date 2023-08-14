import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { Info } from "./Info";
import { Address } from "./Address";
import { Permissions } from "./Permissions";
import { ProducerInfo } from "./ProducerInfo";
import { Actions } from "./Actions";

import { useAsync } from "../../../../hooks/useAsync";
import { getAccount } from "../../../../api";

import styles from "./AccountTab.module.sass";

export const AccountTab = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [account] = useAsync(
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
}
