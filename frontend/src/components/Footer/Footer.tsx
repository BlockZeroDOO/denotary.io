import { Container } from "components/Container";
import { clsx } from "library/clsx";
import { forwardRef } from "react";

import styles from "./Footer.module.sass";
import { ReactComponent as IconLogo } from "./img/iconLogo.svg";

export type TFooterProps = TForwardProps<{

}, 'div'>;

export const Footer = forwardRef<HTMLDivElement, TFooterProps>(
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
        className={clsx(styles.footer, className)}
        {...props}
      >
        <Container className={styles.container}>
          <div className={styles.cont}>
            {children}
          </div>

          <IconLogo />
        </Container>
      </div>
    );
  }
);