import { Container } from "components/Container";
import { clsx } from "library/clsx";
import { forwardRef } from "react";

import styles from "./Header.module.sass";
import logo from "./img/logo.svg";

export type THeaderProps = TForwardProps<{

}, 'div'>;

export const Header = forwardRef<HTMLDivElement, THeaderProps>(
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
        className={clsx(styles.header, className)}
        {...props}
      >
        <Container className={styles.container}>
          <img className={styles.logo} src={logo} />

          {children}
        </Container>
      </div>
    );
  }
);