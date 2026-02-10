import React from "react";
import { useLocation } from "react-router-dom";
import { Dropdown } from "antd";
import type { MenuProps } from "antd";

import { clsx } from "library";
import { ReactComponent as DashboardIcon } from "icons/dashboardIcon.svg";
import { ReactComponent as WalletIcon } from "icons/walletIcon.svg";
import { ReactComponent as TickIcon } from "icons/tickIcon.svg";
import { ReactComponent as BridgesIcon } from "icons/bridgesIcon.svg";
import { ReactComponent as DevIcon } from "icons/devIcon.svg";
import { ReactComponent as SwapIcon } from "icons/exchangeSwap.svg";
import { ReactComponent as NftMarketIcon } from "icons/nftMarket.svg";
import { BookOutlined, HolderOutlined } from "@ant-design/icons";

import styles from "./Navigation.module.sass";
import { DEPLOY_URL, DEVELOPER_PORTAL_URL, EXPLORER_URL, TESTNET_EXPLORER_URL, WIKI_URL } from "constants/urls";

const servicesItems: MenuProps["items"] = [
  {
    key: "nft",
    label: (
      <a target="_blank" rel="noreferrer noopener" href={`${EXPLORER_URL}/nft-market`}>
        <NftMarketIcon style={{ width: 16, marginRight: 8 }}/> NFT
      </a>
    ),
  },
  {
    key: "bridges",
    label: (
      <a target="_blank" rel="noreferrer noopener" href={`${EXPLORER_URL}/bridges`}>
        <BridgesIcon style={{ width: 16, marginRight: 8 }}/> Bridges
      </a>
    ),
  },
  {
    key: "swap",
    label: (
      <a target="_blank" rel="noreferrer noopener" href={`${EXPLORER_URL}/swap`}>
        <SwapIcon style={{ width: 16, marginRight: 8 }}/> Swap
      </a>
    ),
  },
];

const developItems: MenuProps["items"] = [
  {
    key: "docs",
    label: (
      <a target="_blank" rel="noreferrer noopener" href={DEVELOPER_PORTAL_URL}>
        Docs
      </a>
    ),
  },
  {
    key: "testnet",
    label: (
      <a target="_blank" rel="noreferrer noopener" href={TESTNET_EXPLORER_URL}>
        Testnet
      </a>
    ),
  },
  {
    key: "deploy",
    label: (
      <a target="_blank" rel="noreferrer noopener" href={DEPLOY_URL}>
        Deploy
      </a>
    ),
  },
];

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

      <Dropdown menu={{ items: servicesItems }} placement="bottomLeft" arrow>
        <span className={clsx(styles.navItem, styles.dropdownTrigger)}>
          <HolderOutlined className={styles.icon}/> Services
        </span>
      </Dropdown>

      <Dropdown menu={{ items: developItems }} placement="bottomLeft" arrow>
        <span className={clsx(styles.navItem, styles.dropdownTrigger)}>
          <DevIcon className={styles.icon}/> Develop
        </span>
      </Dropdown>

      <a
        className={clsx(styles.navItem)}
        target="_blank"
        rel="noreferrer noopener"
        href={WIKI_URL}
      ><BookOutlined className={styles.icon}/> WIKI</a>
    </nav>
  );
};
