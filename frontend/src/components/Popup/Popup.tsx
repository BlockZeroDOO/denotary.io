import React, { ReactNode } from "react";

import styles from "./Popup.module.sass";

interface IPopup {
  children: string
}

export const Popup = ({ children }: IPopup) => {
  return (
    <div className={styles.container}>
      <span className={styles.content}>
        {children}
      </span>
    </div>
  )
}
