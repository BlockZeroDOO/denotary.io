import React, { forwardRef } from "react";

import { clsx } from "../../library/clsx";

import styles from "./Button.module.sass";

export type TButtonProps = TForwardProps<{}, 'button'>;

export const Button = forwardRef<HTMLButtonElement, TButtonProps>((
  {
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
    className={clsx(styles.button, className)}
    {...props}
  >
    {children}
  </button>
})
