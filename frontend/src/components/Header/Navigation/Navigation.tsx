import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import { clsx } from "library";
import { RootState } from "store";
import { ReactComponent as DashboardIcon } from "icons/dashboardIcon.svg";
import { ReactComponent as WalletIcon } from "icons/walletIcon.svg";
import { ReactComponent as TickIcon } from "icons/tickIcon.svg";
import { ReactComponent as BridgesIcon } from "icons/bridgesIcon.svg";
import { ReactComponent as DevIcon } from "icons/devIcon.svg";
import { ReactComponent as SwapIcon } from "icons/exchangeSwap.svg";
import { ReactComponent as NftMarketIcon } from "icons/nftMarket.svg";

import styles from "./Navigation.module.sass";

export const Navigation = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const isDark = location.pathname === '/404'
  const isWallet = location.pathname === '/wallet';
  const handleNavigate = (path: string) => {
    navigate(path);
    window.scrollTo(0, 0);
  };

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
        href="https://explorer.globalforce.io/dashboard"
      ><DashboardIcon className={styles.icon}/> Dashboard</a>

        <a
          className={clsx(
            styles.navItem,
            [styles.active, isWallet]
          )}
          href={'/wallet'}
          onClick={(event) => {
            event.preventDefault();
            handleNavigate('/wallet');
          }}
        ><WalletIcon className={styles.icon}/> Wallet</a>

      <a
        className={clsx(styles.navItem)}
        target="_blank"
        rel="noreferrer noopener"
        href="https://explorer.globalforce.io/producers"
      ><TickIcon className={styles.icon}/> Producers</a>

      <a
        className={clsx(styles.navItem)}
        target="_blank"
        rel="noreferrer noopener"
        href="https://explorer.globalforce.io/nft-market"
      ><NftMarketIcon className={styles.icon}/> NFT</a>

      <a
        className={clsx(styles.navItem)}
        target="_blank"
        rel="noreferrer noopener"
        href="https://explorer.globalforce.io/bridges"
      ><BridgesIcon className={styles.icon}/> Bridges</a>

      <a
        className={clsx(styles.navItem)}
        target="_blank"
        rel="noreferrer noopener"
        href="https://docs.globalforce.io"
      ><DevIcon className={styles.icon}/> Develop</a>

      <a
        className={clsx(styles.navItem)}
        target="_blank"
        rel="noreferrer noopener"
        href="https://explorer.globalforce.io/swap"
      ><SwapIcon className={styles.icon}/> Swap</a>
    </nav>
  )
}
