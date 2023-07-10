import { makeApp } from "App";

import styles from "./notFoundPage.module.sass";

export const NotFoundPage = makeApp(() => {
  return (
    <div className={styles.container}>
      not found
    </div>
  )
});
