import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import { clsx } from "library";
import { RootState } from "store";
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

import styles from "./NavMobile.module.sass";

export const NavMobile = () => {
  const [open, setOpen] = useState(false)

  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : 'auto'
  }, [open])

  const isDark = location.pathname === '/404'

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
            href="https://explorer.globalforce.io/dashboard"
          ><DashboardIcon className={styles.icon}/> Dashboard</a>

            <a
              className={clsx(styles.navItem, [styles.dark, isDark])}
              target="_blank"
              rel="noreferrer noopener"
              href="https://explorer.globalforce.io/wallet"
            ><WalletIcon className={styles.icon}/> Wallet</a>

          <a
            className={clsx(styles.navItem, [styles.dark, isDark])}
            target="_blank"
            rel="noreferrer noopener"
            href="https://explorer.globalforce.io/producers"
          ><TickIcon className={styles.icon}/> Producers</a>

          <a
            className={clsx(styles.navItem, [styles.dark, isDark])}
            target="_blank"
            rel="noreferrer noopener"
            href="https://explorer.globalforce.io/nft-market"
          ><NftMarketIcon className={styles.icon}/> NFT</a>

          <a
            className={clsx(styles.navItem, [styles.dark, isDark])}
            target="_blank"
            rel="noreferrer noopener"
            href="https://explorer.globalforce.io/bridges"
          ><BridgesIcon className={styles.icon}/> Bridges</a>

          <a
            className={clsx(styles.navItem, [styles.dark, isDark])}
            target="_blank"
            rel="noreferrer noopener"
            href="https://docs.globalforce.io/bridges"
          ><DevIcon className={styles.icon}/> Bridges</a>

          <a
            className={clsx(styles.navItem, [styles.dark, isDark])}
            target="_blank"
            rel="noreferrer noopener"
            href="https://explorer.globalforce.io/swap"
          ><SwapIcon className={styles.icon}/> Swap</a>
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
  )
}
