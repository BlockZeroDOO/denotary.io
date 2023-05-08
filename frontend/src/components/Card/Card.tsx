import { clsx } from "library/clsx";
import { forwardRef } from "react";

import styles from "./Card.module.sass";

export type TCardProps = TForwardProps<{
  isDark?: boolean;
}, 'div'>;

export const Card = forwardRef<HTMLDivElement, TCardProps>(
  (
    {
      isDark = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={clsx(styles.card, [styles.dark, isDark], className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);