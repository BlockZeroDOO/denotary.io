import React from "react";
import { useNavigate } from "react-router-dom";

import { ReactComponent as DashboardIcon } from "../../../assets/icons/dashboardIcon.svg";
import { ReactComponent as WalletIcon } from "../../../assets/icons/walletIcon.svg";
import { ReactComponent as ProducersIcon } from "../../../assets/icons/producersIcon.svg";
import { ReactComponent as BridgesIcon } from "../../../assets/icons/bridgesIcon.svg";

import styles from "./Navigation.module.sass";

export const Navigation = () => {
  const navigate = useNavigate();

  return (
    <nav className={styles.navigation}>
      <a className={styles.navItem} onClick={() => navigate('/dashboard')}><DashboardIcon/> Dashboard</a>
      <a className={styles.navItem} onClick={() => navigate('/')}><WalletIcon/> Wallet</a>
      <a className={styles.navItem} onClick={() => navigate('/producers')}><ProducersIcon/> Producers</a>
      <a className={styles.navItem} onClick={() => navigate('/')}><BridgesIcon/> Bridges</a>
    </nav>
  )
}
