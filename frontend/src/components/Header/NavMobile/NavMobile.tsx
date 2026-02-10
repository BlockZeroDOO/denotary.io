import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import { clsx } from "library";
import { ReactComponent as DashboardIcon } from "icons/dashboardIcon.svg";
import { ReactComponent as WalletIcon } from "icons/walletIcon.svg";
import { ReactComponent as TickIcon } from "icons/tickIcon.svg";
import { ReactComponent as BridgesIcon } from "icons/bridgesIcon.svg";
import { ReactComponent as DevIcon } from "icons/devIcon.svg";
import { ReactComponent as MailIcon } from "icons/mailIcon.svg";
import { ReactComponent as TelegramIcon } from "icons/telegramIcon.svg";
import { ReactComponent as XIcon } from "icons/xIcon.svg";
import { ReactComponent as LinkedinIcon } from "icons/linkedinIcon.svg";
import { ReactComponent as SwapIcon } from "icons/exchangeSwap.svg";
import { ReactComponent as NftMarketIcon } from "icons/nftMarket.svg";
import { BookOutlined, HolderOutlined } from "@ant-design/icons";

import styles from "./NavMobile.module.sass";
import { DEPLOY_URL, DEVELOPER_PORTAL_URL, EXPLORER_URL, TESTNET_EXPLORER_URL, WIKI_URL } from "constants/urls";

export const NavMobile = () => {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [developOpen, setDevelopOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  const isDark = location.pathname === "/404";

  return (
    <div className={clsx(styles.container, [styles.dark, isDark])}>

      <div className={styles.navBox} onClick={() => setOpen(!open)}>
        <div className={clsx(styles.bar, [styles.barUp, open])}/>
        <div className={clsx(styles.bar, [styles.barMid, open])}/>
        <div className={clsx(styles.bar, [styles.barDown, open])}/>
      </div>

      <div className={clsx(styles.menu, [styles.openMenu, open], [styles.darkMenu, isDark])}>
        <nav className={styles.nav}>
          <a
            className={clsx(styles.navItem, [styles.dark, isDark])}
            target="_blank"
            rel="noreferrer noopener"
            href={`${EXPLORER_URL}/dashboard`}
          ><DashboardIcon className={styles.icon}/> Explorer</a>

          <a
            className={clsx(
              styles.navItem,
              [styles.dark, isDark]
            )}
            target="_blank"
            rel="noreferrer noopener"
            href={`${EXPLORER_URL}/wallet`}
          ><WalletIcon className={styles.icon}/> Wallet</a>

          <a
            className={clsx(styles.navItem, [styles.dark, isDark])}
            target="_blank"
            rel="noreferrer noopener"
            href={`${EXPLORER_URL}/producers`}
          ><TickIcon className={styles.icon}/> Producers</a>

          {/* Services accordion */}
          <div className={styles.dropdownSection}>
            <div
              className={clsx(styles.navItem, styles.dropdownHeader, [styles.dark, isDark])}
              onClick={() => setServicesOpen(!servicesOpen)}
            >
              <HolderOutlined className={styles.icon}/> Services
              <span className={clsx(styles.arrow, [styles.arrowOpen, servicesOpen])}>&#9662;</span>
            </div>
            <div className={clsx(styles.dropdownBody, [styles.dropdownBodyOpen, servicesOpen])}>
              <a
                className={clsx(styles.subItem, [styles.dark, isDark])}
                target="_blank"
                rel="noreferrer noopener"
                href={`${EXPLORER_URL}/nft-market`}
              ><NftMarketIcon className={styles.subIcon}/> NFT</a>
              <a
                className={clsx(styles.subItem, [styles.dark, isDark])}
                target="_blank"
                rel="noreferrer noopener"
                href={`${EXPLORER_URL}/bridges`}
              ><BridgesIcon className={styles.subIcon}/> Bridges</a>
              <a
                className={clsx(styles.subItem, [styles.dark, isDark])}
                target="_blank"
                rel="noreferrer noopener"
                href={`${EXPLORER_URL}/swap`}
              ><SwapIcon className={styles.subIcon}/> Swap</a>
            </div>
          </div>

          {/* Develop accordion */}
          <div className={styles.dropdownSection}>
            <div
              className={clsx(styles.navItem, styles.dropdownHeader, [styles.dark, isDark])}
              onClick={() => setDevelopOpen(!developOpen)}
            >
              <DevIcon className={styles.icon}/> Develop
              <span className={clsx(styles.arrow, [styles.arrowOpen, developOpen])}>&#9662;</span>
            </div>
            <div className={clsx(styles.dropdownBody, [styles.dropdownBodyOpen, developOpen])}>
              <a
                className={clsx(styles.subItem, [styles.dark, isDark])}
                target="_blank"
                rel="noreferrer noopener"
                href={DEVELOPER_PORTAL_URL}
              > Docs</a>
              <a
                className={clsx(styles.subItem, [styles.dark, isDark])}
                target="_blank"
                rel="noreferrer noopener"
                href={TESTNET_EXPLORER_URL}
              > Testnet</a>
              <a
                className={clsx(styles.subItem, [styles.dark, isDark])}
                target="_blank"
                rel="noreferrer noopener"
                href={DEPLOY_URL}
              > Deploy</a>
            </div>
          </div>

          <a
            className={clsx(styles.navItem)}
            target="_blank"
            rel="noreferrer noopener"
            href={WIKI_URL}
          ><BookOutlined className={styles.icon}/> WIKI</a>
        </nav>

        <div className={styles.links}>
          <div className={styles.call}>
            <div className={clsx(styles.phone, [styles.darkPhone, isDark])}>
              <MailIcon/>
              <a
                className={clsx(styles.link, [styles.darkLink, isDark])}
                href="mailto:info@swisstechcapital.com"
              >
                info@swisstechcapital.com
              </a>
            </div>
          </div>

          <div className={styles.iconBox}>
            <a
              href='https://t.me/globalforceio'
              target="_blank"
              rel="noreferrer noopener"
              className={clsx(styles.icon, [styles.darkThemeIcon, isDark])}
            ><TelegramIcon/></a>
            <a
              href='https://t.me/+yrwtEHp_l2FkOTcy'
              target="_blank"
              rel="noreferrer noopener"
              className={clsx(styles.icon, [styles.darkThemeIcon, isDark])}
            ><TelegramIcon/></a>
            <a
              href='https://x.com/globalforce_io'
              target="_blank"
              rel="noreferrer noopener"
              className={clsx(styles.icon, [styles.darkThemeIcon, isDark])}
            ><XIcon/></a>
            <a
              href='https://www.linkedin.com/company/globalforce-io/about/?viewAsMember=true'
              target="_blank"
              rel="noreferrer noopener"
              className={clsx(styles.icon, [styles.darkThemeIcon, isDark])}
            ><LinkedinIcon/></a>
          </div>
        </div>
      </div>
    </div>
  );
};
