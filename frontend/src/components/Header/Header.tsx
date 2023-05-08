import { Container } from "components/Container";
import { clsx } from "library/clsx";
import { forwardRef } from "react";
import { useNavigate } from "react-router-dom";

import styles from "./Header.module.sass";
import { ReactComponent as IconLogo } from "./img/logo.svg";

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
    const navigate = useNavigate();

    return (
      <div
        ref={ref}
        className={clsx(styles.header, className)}
        {...props}
      >
        <Container className={styles.container}>
          <IconLogo data-click onClick={() => navigate('/')} className={styles.logo} />

          {children}
        </Container>
      </div>
    );
  }
);