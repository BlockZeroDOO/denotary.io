import React, { forwardRef, ButtonHTMLAttributes } from "react";

import { clsx } from "library";

import styles from "./Button.module.sass";

export type TButtonProps = {
  isLight?: boolean;
  disabled?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = forwardRef<HTMLButtonElement, TButtonProps>((
  {
    isLight = false,
    disabled = false,
    style = {},
    className,
    children,
    type = "button",
    ...props
  },
  ref
) => {
  return <button
    type={type}
    disabled={disabled}
    ref={ref}
    style={{ ...style }}
    className={clsx(styles.button, [styles.light, isLight], [styles.disabled, disabled], className)}
    {...props}
  >
    {children}
  </button>
})
