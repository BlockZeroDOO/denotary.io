import { forwardRef, useContext, useEffect, useState } from "react";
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
import { WSContext } from "../../App";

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
    const [sessionId, setSessionId] = useState('ASDASDASDASD123123!AAAAA')

    const { connected, sendMessage } = useContext(WSContext) as any

    const navigate = useNavigate();
    const location = useLocation()

    const isDark = location.pathname === '/' || location.pathname === '/404'
    const tablet = 768

    useEffect(() => {
      let session = make_session();
      setSessionId(session)
    }, [])

    function make_session() {
      var result = '';
      var characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789!?@%';
      var charactersLength = characters.length;
      for (var i = 0; i < 24; i++) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
      }
      return result;
    }

    function auth(desktop: any) {
      console.log('PAGE send auth');
      var data = { req: true, session: sessionId, action: 'auth' };
      if (desktop) {
        sendMessage(JSON.stringify(data), { binary: false });
      } else {
        window.postMessage(data, '*');
      }
    }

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
              className={clsx(styles.actionIcon, styles.searchIcon, [styles.darkSearch, isDark])}
              onClick={() => setVisibleSearch(!visibleSearch)}
            />
            <WifiIcon
              className={styles.actionIcon}
              style={{ fill: connected ? 'var(--greenActive)' : 'var(--lightred)' }}
            />
            <FingerscanIcon
              className={clsx(styles.actionIcon, styles.fingerscan, [styles.darkFingerscan, isDark])}
              onClick={() => auth(true)}
            />
          </div>

        </Container>

        {visibleSearch && screen.width < tablet &&
            <div className={styles.searchMobile}>
                <ClickAwayListener onClickAway={() => setVisibleSearch(false)}>
                    <Search/>
                </ClickAwayListener>
            </div>
        }

      </div>
    );
  }
);
