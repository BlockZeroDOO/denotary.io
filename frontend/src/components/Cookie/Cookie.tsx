import React from "react";

import { clsx } from "../../library";

import { Button } from "../Button";

import styles from "./Cookie.module.sass";

interface ICookie {
  isOpen: boolean,
  onClose: () => any,
}

export const Cookie = ({ isOpen, onClose }: ICookie) => {
  return (
    <div className={clsx(styles.container, [styles.closed, !isOpen])}>
      <div className={styles.titleBox}>
        <h3 className={styles.title}>Cookie</h3>

        <Button className={styles.button} onClick={onClose}>
          <span className={styles.bar} style={{ position: 'absolute', transform: 'rotate(45deg)' }}/>
          <span className={styles.bar} style={{ transform: 'rotate(-45deg)' }}/>
        </Button>
      </div>

      <p style={{ margin: '10px', }}>The site uses cookies technology. If you do not agree to the use of this
        technology, please leave this site.</p>
    </div>
  )
}
