import React from "react";

import { Button } from "../Button";

import { clsx } from "../../library";

import styles from "./Modal.module.sass";

interface IModal {
  isOpen: boolean,
  children: any,
  title: string,
  windowStyle?: any,
  onClose: () => any
}

export const Modal =
  ({
     isOpen,
     children,
     title,
     windowStyle,
     onClose
   }: IModal) => {

    return (
      <div className={clsx(styles.container, [styles.closed, !isOpen])} style={windowStyle}>
        <div className={styles.titleBox}>
          <h3 className={styles.title}>{title}</h3>

          <Button className={styles.button} onClick={onClose}>
            <span className={styles.bar} style={{ position: 'absolute', transform: 'rotate(45deg)' }}/>
            <span className={styles.bar} style={{ transform: 'rotate(-45deg)' }}/>
          </Button>
        </div>

        {children}
      </div>
    )
  }
