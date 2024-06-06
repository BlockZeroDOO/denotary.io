import { useEffect } from "react";
import { useDispatch } from "react-redux";

import { Blocks, NetworkStats, Producers, Transactions } from "widgets";
import { getInfo } from "api";
import { setInfo } from "store";

import styles from "./Dashboard.module.sass";

export const DashboardPage = () => {
  // const dispatch = useDispatch()

  // const getInfoData = async () => {
  //   await getInfo()
  //     .then((response) => {
  //       dispatch(setInfo(response))
  //     })
  // }
  //
  // useEffect(() => {
  //   const interval = setInterval(getInfoData, 1000)
  //
  //   return () => clearInterval(interval)
  // }, [])

  return (
    <div className={styles.container}>
      <NetworkStats/>
      <Blocks limit={8}/>
      <Producers limit={10}/>
      <Transactions limit={8}/>
    </div>
  );
}
