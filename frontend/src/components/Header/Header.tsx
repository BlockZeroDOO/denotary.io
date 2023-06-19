import { forwardRef } from "react";
import { useNavigate } from "react-router-dom";

import { Container } from "components";

import { clsx } from "library/clsx";
import { ReactComponent as SearchIcon } from "../../assets/icons/searchIcon.svg";
import { ReactComponent as WifiIcon } from "../../assets/icons/wifiIcon.svg";
import { ReactComponent as FingerscanIcon } from "../../assets/icons/fingerscanIcon.svg";

import styles from "./Header.module.sass";
import { ReactComponent as IconLogo } from "./img/logo.svg";
import { Navigation } from "./Navigation";

export type THeaderProps = TForwardProps<{}, 'div'>;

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
          <IconLogo data-click onClick={() => navigate('/')} className={styles.logo}/>
          <Navigation/>
          <div className={styles.actionBox}>
            <SearchIcon className={styles.actionIcon} style={{ marginRight: '8px' }}/>
            <WifiIcon className={styles.actionIcon}/>
            <FingerscanIcon className={styles.actionIcon}/>
          </div>
        </Container>
      </div>
    );
  }
);
