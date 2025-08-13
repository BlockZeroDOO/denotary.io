import React, { forwardRef, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { Container } from "components";
import { clsx } from "library";
import { ReactComponent as LogoIconLight } from 'icons/logoIconLight.svg'

import { Navigation } from "./Navigation";
import { NavMobile } from "./NavMobile";

import styles from "./Header.module.sass";
import { useScreenSize } from "hooks/useScreenSize";

export type THeaderProps = TForwardProps<{}, 'div'>;

export const Header = forwardRef<HTMLDivElement, THeaderProps>(
  (
    {
      className,
      ...props
    },
    ref
  ) => {

    const location = useLocation()
    const navigate = useNavigate()
    const isDark = location.pathname === '/404'
    const isMoreThanTablet = useScreenSize(990)

    return (
      <div
        ref={ref}
        className={clsx(styles.header, [styles.dark, isDark], className)}
        {...props}
      >
        <Container className={styles.container}>
          <a
            className={styles.logo}
            onClick={() => {
              navigate('/')
              window.scrollTo(0, 0)
            }}
          >
            <LogoIconLight/>
          </a>

          {isMoreThanTablet ? <Navigation/> : <NavMobile/>}

        </Container>
      </div>
    );
  }
);
