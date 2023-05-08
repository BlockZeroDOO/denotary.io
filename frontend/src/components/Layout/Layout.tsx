import { clsx } from "library/clsx";
import { forwardRef } from "react";

import styles from "./Layout.module.sass";

export type TLayoutProps = TForwardProps<{

}, 'div'>;

export const Layout = forwardRef<HTMLDivElement, TLayoutProps>(
  (
    {
      className,
      children,
      ...props
    },
    ref
  ) => {

    return (
      <div
        ref={ref}
        className={clsx(styles.layout, className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);