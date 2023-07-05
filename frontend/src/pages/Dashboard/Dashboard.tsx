import { makeApp } from "App";
import { Blocks, NetworkStats, Producers, Transactions } from "../../widgets";

import styles from "./Dashboard.module.sass";

export const DashboardPage = makeApp(
  () => {

    return (
      <div className={styles.container}>
        <NetworkStats/>
        <Blocks limit={8}/>
        <Producers limit={10}/>
        <Transactions limit={8}/>
      </div>
    );
  }
);
