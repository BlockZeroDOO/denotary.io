import { forwardRef } from "react";

import { clsx } from "library/clsx";

import styles from "./Card.module.sass";

type TOverflow = 'visible' | 'hidden' | 'scroll' | 'auto';

export type TCardProps = TForwardProps<{
  isDark?: boolean;
  isLight?: boolean
  isCustom?: boolean
  overflow?: TOverflow | { x?: TOverflow; y?: TOverflow; };
}, 'div'>;

export const Card = forwardRef<HTMLDivElement, TCardProps>(
  (
    {
      isDark = false,
      isCustom = false,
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
        className={clsx(styles.card, [styles.dark, isDark], [styles.light, !isCustom], [styles.custom, isCustom], className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
