import React from "react";
import { useLocation } from "react-router-dom";

import { clsx } from "library";
import { ReactComponent as DashboardIcon } from "icons/dashboardIcon.svg";
import { ReactComponent as WalletIcon } from "icons/walletIcon.svg";
import { ReactComponent as TickIcon } from "icons/tickIcon.svg";
import { ReactComponent as DevIcon } from "icons/devIcon.svg";
import { BookOutlined } from "@ant-design/icons";

import styles from "./Navigation.module.sass";
import { DEVELOPER_PORTAL_URL, EXPLORER_URL, WIKI_URL } from "constants/urls";

export const Navigation = () => {
  const location = useLocation();
  const isDark = location.pathname === "/404";

  return (
    <nav
      className={clsx(
        styles.container,
        [styles.dark, isDark]
      )}
    >
      <a
        className={clsx(styles.navItem)}
        target="_blank"
        rel="noreferrer noopener"
        href={`${EXPLORER_URL}/dashboard`}
      ><DashboardIcon className={styles.icon}/> Explorer</a>

      <a
        className={clsx(styles.navItem)}
        target="_blank"
        rel="noreferrer noopener"
        href={`${EXPLORER_URL}/wallet`}
      ><WalletIcon className={styles.icon}/> Wallet</a>

      <a
        className={clsx(styles.navItem)}
        target="_blank"
        rel="noreferrer noopener"
        href={`${EXPLORER_URL}/producers`}
      ><TickIcon className={styles.icon}/> Producers</a>

      <a
        className={clsx(styles.navItem)}
        target="_blank"
        rel="noreferrer noopener"
        href={DEVELOPER_PORTAL_URL}
      ><DevIcon className={styles.icon}/> Docs</a>

      <a
        className={clsx(styles.navItem)}
        target="_blank"
        rel="noreferrer noopener"
        href={WIKI_URL}
      ><BookOutlined className={styles.icon}/> WIKI</a>
    </nav>
  );
};
