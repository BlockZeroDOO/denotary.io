import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Blocks, NetworkStats, Producers, Transactions } from "widgets";
import { getInfo } from "api";
import { RootState, setInfo } from "store";

import styles from "./Dashboard.module.sass";

export const DashboardPage = () => {
  const dispatch = useDispatch()
  const testnet = useSelector((state: RootState) => state.info.testnet)

  const getInfoData = async () => {
    await getInfo()
      .then((response) => {
        dispatch(setInfo(response))
      })
  }

  useEffect(() => {
    const interval = setInterval(getInfoData, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className={styles.container}>
      {testnet && <h1 className={styles.title}>GlobalForce Testnet</h1>}
      <NetworkStats/>
      <Blocks limit={8}/>
      <Producers limit={10}/>
      <Transactions limit={8}/>
    </div>
  );
}
