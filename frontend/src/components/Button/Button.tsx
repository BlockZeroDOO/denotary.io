import React, { forwardRef } from "react";

import { clsx } from "../../library/clsx";

import styles from "./Button.module.sass";

export type TButtonProps = TForwardProps<{
  isLight?: boolean
}, 'button'>;

export const Button = forwardRef<HTMLButtonElement, TButtonProps>((
  {
    isLight = false,
    style = {},
    className,
    children,
    ...props
  },
  ref
) => {
  return <button
    ref={ref}
    style={{ ...style }}
    className={clsx(styles.button, [styles.light, isLight], className)}
    {...props}
  >
    {children}
  </button>
})
