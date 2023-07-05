import { makeApp } from "../../App";
import { Transactions } from "../../widgets";

import styles from "./TransactionsPage.module.sass";

export const TransactionsPage = makeApp(() => {
  return (
    <div className={styles.container}>
      <Transactions/>
    </div>
  )
})
