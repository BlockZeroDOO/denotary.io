import { makeApp } from "../../App";
import { Blocks } from "../../widgets";

import styles from "./BlocksPage.module.sass";

export const BlocksPage = makeApp(() => {
  return (
    <div className={styles.container}>
      <Blocks/>
    </div>
  )
})
