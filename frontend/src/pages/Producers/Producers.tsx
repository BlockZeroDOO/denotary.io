import { makeApp } from "App";
import { Producers } from "widgets/Producers";

import styles from "./ProducersPage.module.sass";

export const ProducersPage = makeApp(() => {
  return (
    <div className={styles.container}>
      <Producers/>
    </div>
  )
});
