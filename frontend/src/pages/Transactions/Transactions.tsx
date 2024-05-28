import { Transactions } from "widgets";

import styles from "./TransactionsPage.module.sass";

export const TransactionsPage = () => {
  return (
    <div className={styles.container}>
      <Transactions/>
    </div>
  )
}
