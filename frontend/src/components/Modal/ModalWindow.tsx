import React, { forwardRef } from "react";

import { clsx } from "../../library";

import { Button } from "../Button";

import styles from "./ModalWindow.module.sass";

type TModalWindowProps = TForwardProps<{
  children: any,
  title: string,
  onClose: () => any,
}, 'div'>

export const ModalWindow = forwardRef<HTMLDivElement, TModalWindowProps>((
    {
      children,
      title,
      onClose
    }, ref) => {
    return (
      <div className={clsx(styles.container)} ref={ref} tabIndex={-1}>
        <h3 className={styles.title}>{title}</h3>

        <Button className={styles.button} onClick={onClose}>
          <span className={styles.bar} style={{ position: 'absolute', transform: 'rotate(45deg)' }}/>
          <span className={styles.bar} style={{ transform: 'rotate(-45deg)' }}/>
        </Button>

        {children}
      </div>
    )
  }
)
