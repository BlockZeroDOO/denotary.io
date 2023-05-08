import { clsx } from "library/clsx";
import { forwardRef } from "react";

import styles from "./Card.module.sass";

type TOverflow = 'visible' | 'hidden' | 'scroll' | 'auto';

export type TCardProps = TForwardProps<{
  isDark?: boolean;
  overflow?: TOverflow | { x?: TOverflow; y?: TOverflow; };
}, 'div'>;

export const Card = forwardRef<HTMLDivElement, TCardProps>(
  (
    {
      isDark = false,
      style = {},
      overflow = undefined,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const overflowStyle = (
      typeof overflow === 'string' ? ({
        overflow
      }) : (
        typeof overflow === 'object' ? ({
          overflowX: overflow.x,
          overflowY: overflow.y
        }) : ({})
      )
    );

    return (
      <div
        ref={ref}
        style={{ ...style, ...overflowStyle }}
        className={clsx(styles.card, [styles.dark, isDark], className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);