import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { clsx } from "library";
import { ReactComponent as DashboardIcon } from "icons/dashboardIcon.svg";
import { ReactComponent as WalletIcon } from "icons/walletIcon.svg";
import { ReactComponent as TickIcon } from "icons/tickIcon.svg";
import { ReactComponent as BridgesIcon } from "icons/bridgesIcon.svg";
import { ReactComponent as CallIcon } from "icons/callIcon.svg";
import { ReactComponent as MailIcon } from "icons/mailIcon.svg";
import { ReactComponent as TelegramIcon } from "icons/telegramIcon.svg";
import { ReactComponent as TwitterIcon } from "icons/twitterIcon.svg";
import { ReactComponent as MediumIcon } from "icons/mediumIcon.svg";
import { ReactComponent as InstagramIcon } from "icons/instagramIcon.svg";
import { ReactComponent as DiscordIcon } from "icons/discordIcon.svg";

import styles from "./NavMobile.module.sass";

export const NavMobile = () => {
  const [open, setOpen] = useState(false)

  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : 'auto'
  }, [open])

  const isDark = location.pathname === '/' || location.pathname === '/404'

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

          <a className={clsx(styles.navItem, [styles.dark, isDark])}><WalletIcon className={styles.icon}/> Wallet</a>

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

          <a className={clsx(styles.navItem, [styles.dark, isDark])}><BridgesIcon className={styles.icon}/> Bridges</a>
        </nav>

        <div className={styles.links}>
          <div className={styles.call}>
            {/*<div className={clsx(styles.phone, [styles.darkPhone, isDark])}>*/}
            {/*  <CallIcon/>*/}
            {/*  <a*/}
            {/*    className={clsx(styles.link, [styles.darkLink, isDark])}*/}
            {/*    href="tel:+91233455555"*/}
            {/*  >*/}
            {/*    + 9 123 345 55 55*/}
            {/*  </a>*/}
            {/*</div>*/}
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

          <div className={clsx(styles.iconBox, [styles.darkIconBox, isDark])}>
            <a><TelegramIcon/></a>
            <a><TwitterIcon/></a>
            <a><MediumIcon/></a>
            <a><InstagramIcon/></a>
            <a><DiscordIcon/></a>
          </div>
        </div>

      </div>

    </div>
  )
}
