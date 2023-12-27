import React, { forwardRef } from "react";

import { clsx } from "../../library";

import styles from "./Button.module.sass";

export type TButtonProps = TForwardProps<{
  isLight?: boolean,
  disabled?: boolean
}, 'button'>;

export const Button = forwardRef<HTMLButtonElement, TButtonProps>((
  {
    isLight = false,
    disabled = false,
    style = {},
    className,
    children,
    ...props
  },
  ref
) => {
  return <button
    disabled={disabled}
    ref={ref}
    style={{ ...style }}
    className={clsx(styles.button, [styles.light, isLight], [styles.disabled, disabled], className)}
    {...props}
  >
    {children}
  </button>
})
