import { forwardRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ClickAwayListener } from "@mui/base";

import { Navigation } from "./Navigation";

import { clsx } from "library/clsx";
import { ReactComponent as SearchIcon } from "../../assets/icons/searchIcon.svg";
import { ReactComponent as WifiIcon } from "../../assets/icons/wifiIcon.svg";
import { ReactComponent as FingerscanIcon } from "../../assets/icons/fingerscanIcon.svg";
import { ReactComponent as LogoIconLight } from '../../assets/icons/logoIconLight.svg'
import { ReactComponent as LogoIconDark } from '../../assets/icons/logoIconDark.svg'
import { Container, Search } from "components";

import styles from "./Header.module.sass";

export type THeaderProps = TForwardProps<{}, 'div'>;

export const Header = forwardRef<HTMLDivElement, THeaderProps>(
  (
    {
      className,
      ...props
    },
    ref
  ) => {
    const [visibleSearch, setVisibleSearch] = useState(false)

    const navigate = useNavigate();
    const location = useLocation()

    const isDark = location.pathname === '/' || location.pathname === '/404'
    const mobile = 375
    const tablet = 768

    return (
      <div
        ref={ref}
        className={clsx(styles.header, [styles.dark, isDark], className)}
        {...props}
      >
        <Container className={styles.container}>
          {isDark
            ?
            <span className={styles.logoBox}>
              <LogoIconLight
                data-click
                onClick={() => navigate('/')}
                className={styles.logo}
              />
            </span>
            :
            <span className={styles.logoBox}>
              <LogoIconDark
                data-click
                onClick={() => navigate('/')}
                className={styles.logo}
              />
            </span>
          }

          {visibleSearch && screen.width >= tablet
            ?
            <ClickAwayListener onClickAway={() => setVisibleSearch(false)}>
              <Search/>
            </ClickAwayListener>
            :
            <Navigation/>
          }

          <div className={styles.actionBox}>
            <SearchIcon
              className={clsx(styles.actionIcon, [styles.darkSearch, isDark])}
              style={{
                marginRight: '10px',
                opacity: '40%'
              }}
              onClick={() => setVisibleSearch(!visibleSearch)}
            />
            <WifiIcon
              className={styles.actionIcon}
              style={{ fill: 'var(--lightred)' }}
            />
            <FingerscanIcon
              className={clsx(styles.actionIcon, styles.fingerscan, [styles.darkFingerscan, isDark])}
            />
          </div>

          {visibleSearch && screen.width <= mobile &&
              <div className={styles.search}>
                  <ClickAwayListener onClickAway={() => setVisibleSearch(false)}>
                      <Search/>
                  </ClickAwayListener>
              </div>
          }

        </Container>
      </div>
    );
  }
);
