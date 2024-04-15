import { forwardRef } from "react";

import { clsx } from "library";

import styles from "./Container.module.sass";

export type TContainerProps = TForwardProps<{}, 'div'>;

export const Container = forwardRef<HTMLDivElement, TContainerProps>(
  (
    {
      children,
      className,
      ...props
    },
    ref
  ) => {

    return (
      <div
        ref={ref}
        className={clsx(styles.container, className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
