import React, { useState } from "react";

import { Button } from "../Button";
import { clsx } from "../../library/clsx";

import styles from "./Cookie.module.sass";

interface CookieProps {
  isOpen: boolean
}

export const Cookie = ({ isOpen }: CookieProps) => {
  const [close, setClose] = useState(!isOpen)

  const onClose = () => {
    setClose(true)
    localStorage.setItem('acceptedCookie', 'true')
  }

  return (
    <div className={clsx(styles.cookie, [styles.closed, close])}>
      <div className={styles.titleBox}>
        <h3 className={styles.title}>Cookie</h3>
        <Button className={styles.button} onClick={onClose}>
          <span className={styles.bar} style={{ position: 'absolute', transform: 'rotate(45deg)' }}/>
          <span className={styles.bar} style={{ transform: 'rotate(-45deg)' }}/>
        </Button>
      </div>

      <p className={styles.text}>The site uses cookies technology. If you do not agree to the use of this technology,
        please leave this site.</p>
    </div>
  )
}
