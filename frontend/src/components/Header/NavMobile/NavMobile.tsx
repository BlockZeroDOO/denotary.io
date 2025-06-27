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
import { NFT_MARKET } from "constants/routes";

export const NavMobile = () => {
  const [open, setOpen] = useState(false)

  const location = useLocation()
  const navigate = useNavigate()

  const testnet = useSelector((state: RootState) => state.info.testnet)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : 'auto'
  }, [open])

  const isDark = location.pathname === '/' && !testnet || location.pathname === '/404'

  return (
    <div className={clsx(styles.container, [styles.dark, isDark], [styles.containerTN, testnet])}>

      <div className={styles.navBox} onClick={() => setOpen(!open)}>
        <div className={clsx(styles.bar, [styles.barUp, open], [styles.barTN, testnet])}/>
        <div className={clsx(styles.bar, [styles.barMid, open], [styles.barTN, testnet])}/>
        <div className={clsx(styles.bar, [styles.barDown, open], [styles.barTN, testnet])}/>
      </div>

      <div className={clsx(styles.menu, [styles.openMenu, open], [styles.darkMenu, isDark])}>
        <nav className={styles.nav}>
          <a
            className={clsx(styles.navItem, [styles.dark, isDark])}
            href={'/dashboard'}
            onClick={(event) => {
              event.preventDefault()
              navigate('/dashboard')
              window.scrollTo(0, 0)
              setOpen(false)
            }}
          >
            <DashboardIcon className={styles.icon}/> Dashboard
          </a>

          {
            testnet
              ?
              <a
                className={clsx(styles.navItem, [styles.dark, isDark])}
                target="_blank"
                rel="noreferrer noopener"
                href="https://globalforce.io/wallet"
              ><WalletIcon className={styles.icon}/> Wallet</a>
              :
              <a
                className={clsx(styles.navItem, [styles.dark, isDark])}
                href={'/wallet'}
                onClick={(event) => {
                  event.preventDefault()
                  navigate('/wallet')
                  window.scrollTo(0, 0)
                  setOpen(false)
                }}
              ><WalletIcon className={styles.icon}/> Wallet</a>
          }

          <a
            className={clsx(styles.navItem, [styles.dark, isDark])}
            href={'/producers'}
            onClick={(event) => {
              event.preventDefault()
              navigate('/producers')
              window.scrollTo(0, 0)
              setOpen(false)
            }}
          >
            <TickIcon className={styles.icon}/> Producers
          </a>

          {/*<a*/}
          {/*  className={clsx(styles.navItem, [styles.dark, isDark])}*/}
          {/*  href={NFT_MARKET}*/}
          {/*  onClick={(event) => {*/}
          {/*    event.preventDefault()*/}
          {/*    navigate(NFT_MARKET)*/}
          {/*    window.scrollTo(0, 0)*/}
          {/*    setOpen(false)*/}
          {/*  }}*/}
          {/*>*/}
          {/*  <NftMarketIcon className={styles.icon}/> NFT*/}
          {/*</a>*/}

          {!testnet &&
              <a
                  className={clsx(styles.navItem, [styles.dark, isDark])}
                  href="/bridges"
                  onClick={(event) => {
                    event.preventDefault()
                    navigate('/bridges')
                    window.scrollTo(0, 0)
                    setOpen(false)
                  }}
              ><BridgesIcon className={styles.icon}/> Bridges</a>}

          {testnet &&
              <a className={clsx(styles.navItem, [styles.dark, isDark])} href="/develop" onClick={(event) => {
                event.preventDefault()
                navigate('/develop')
                window.scrollTo(0, 0)
                setOpen(false)
              }}><DevIcon className={styles.icon}/> Develop</a>}

          <a
            className={clsx(styles.navItem, [styles.dark, isDark])}
            href="/swap"
            onClick={(event) => {
              event.preventDefault()
              navigate('/swap')
              window.scrollTo(0, 0)
              setOpen(false)
            }}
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
