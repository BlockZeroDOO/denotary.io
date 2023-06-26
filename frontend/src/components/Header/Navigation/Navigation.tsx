import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { ReactComponent as DashboardIcon } from "../../../assets/icons/dashboardIcon.svg";
import { ReactComponent as WalletIcon } from "../../../assets/icons/walletIcon.svg";
import { ReactComponent as ProducersIcon } from "../../../assets/icons/producersIcon.svg";
import { ReactComponent as BridgesIcon } from "../../../assets/icons/bridgesIcon.svg";
import { clsx } from "../../../library/clsx";

import styles from "./Navigation.module.sass";

export const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation()

  const isMainPage = location.pathname === '/'
  const isDashboard = location.pathname === '/dashboard'
  const isProducers = location.pathname === '/producers'

  return (
    <nav className={clsx(styles.navigation, [styles.dark, isMainPage])}>
      <a className={clsx(styles.navItem, [styles.active, isDashboard])}
         onClick={() => navigate('/dashboard')}><DashboardIcon/> Dashboard</a>
      <a className={styles.navItem} onClick={() => navigate('/')}><WalletIcon/> Wallet</a>
      <a className={clsx(styles.navItem, [styles.active, isProducers])}
         onClick={() => navigate('/producers')}><ProducersIcon/> Producers</a>
      <a className={styles.navItem} onClick={() => navigate('/')}><BridgesIcon/> Bridges</a>
    </nav>
  )
}
