import { forwardRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { Navigation } from "./Navigation";

import { clsx } from "library/clsx";
import { ReactComponent as SearchIcon } from "../../assets/icons/searchIcon.svg";
import { ReactComponent as WifiIcon } from "../../assets/icons/wifiIcon.svg";
import { ReactComponent as FingerscanIcon } from "../../assets/icons/fingerscanIcon.svg";
import { ReactComponent as LogoIconLight } from '../../assets/icons/logoIconLight.svg'
import { ReactComponent as LogoIconDark } from '../../assets/icons/logoIconDark.svg'
import logoIconLight from '../../assets/icons/logoIconLight.svg'
import { Container } from "components";

import styles from "./Header.module.sass";
import { NavMobile } from "./Navigation/NavMobile";

export type THeaderProps = TForwardProps<{}, 'div'>;

export const Header = forwardRef<HTMLDivElement, THeaderProps>(
  (
    {
      className,
      ...props
    },
    ref
  ) => {
    const navigate = useNavigate();
    const location = useLocation()

    const isMainPage = location.pathname === '/'

    return (
      <div
        ref={ref}
        className={clsx(styles.header, [styles.dark, isMainPage], className)}
        {...props}
      >
        <Container className={styles.container}>
          {isMainPage
            ? <span className={styles.logoBox}><LogoIconLight data-click onClick={() => navigate('/')}
                                                              className={styles.logo}/></span>
            : <span className={styles.logoBox}><LogoIconDark data-click onClick={() => navigate('/')}
                                                             className={styles.logo}/></span>
          }

          <Navigation/>
          <div className={styles.navMobile}>
            <NavMobile/>
          </div>

          <div className={styles.actionBox}>
            <SearchIcon className={clsx(styles.actionIcon, [styles.darkSearch, isMainPage])}
                        style={{ marginRight: '10px', opacity: '40%' }}/>
            <WifiIcon className={styles.actionIcon} style={{ fill: 'var(--lightRedColor)' }}/>
            <FingerscanIcon
              className={clsx(styles.actionIcon, styles.fingerscan, [styles.darkFingerscan, isMainPage])}/>
          </div>
        </Container>
      </div>
    );
  }
);
