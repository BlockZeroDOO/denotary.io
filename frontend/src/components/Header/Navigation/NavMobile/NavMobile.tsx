import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { clsx } from "../../../../library/clsx";
import { ReactComponent as DashboardIcon } from "../../../../assets/icons/dashboardIcon.svg";
import { ReactComponent as WalletIcon } from "../../../../assets/icons/walletIcon.svg";
import { ReactComponent as ProducersIcon } from "../../../../assets/icons/producersIcon.svg";
import { ReactComponent as BridgesIcon } from "../../../../assets/icons/bridgesIcon.svg";
import { ReactComponent as CallIcon } from "../../../../assets/icons/callIcon.svg";
import { ReactComponent as MailIcon } from "../../../../assets/icons/mailIcon.svg";
import { ReactComponent as TelegramIcon } from "../../../../assets/icons/telegramIcon.svg";
import { ReactComponent as TwitterIcon } from "../../../../assets/icons/twitterIcon.svg";
import { ReactComponent as MediumIcon } from "../../../../assets/icons/mediumIcon.svg";
import { ReactComponent as InstagramIcon } from "../../../../assets/icons/instagramIcon.svg";
import { ReactComponent as DiscordIcon } from "../../../../assets/icons/discordIcon.svg";

import styles from "./NavMobile.module.sass";

export const NavMobile = () => {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : 'auto'
  }, [open])

  const isMainPage = location.pathname === '/'

  return (
    <div className={clsx(styles.container, [styles.dark, isMainPage])}>

      <div onClick={() => setOpen(!open)}>
        <div className={clsx(styles.bar, [styles.barUp, open])}/>
        <div className={clsx(styles.bar, [styles.barMid, open])}/>
        <div className={clsx(styles.bar, [styles.barDown, open])}/>
      </div>

      <div className={clsx(styles.menu, [styles.openMenu, open], [styles.darkMenu, isMainPage])}>

        <nav className={clsx(styles.nav, [styles.dark, isMainPage])}>
          <a className={clsx(styles.navItem)}
             onClick={() => navigate('/dashboard')}><DashboardIcon className={styles.icon}/> Dashboard</a>
          <a className={styles.navItem} onClick={() => navigate('/')}><WalletIcon className={styles.icon}/> Wallet</a>
          <a className={clsx(styles.navItem)} onClick={() => navigate('/producers')}><ProducersIcon
            className={styles.icon}/> Producers</a>
          <a className={styles.navItem} onClick={() => navigate('/')}><BridgesIcon className={styles.icon}/> Bridges</a>
        </nav>

        <div className={styles.links}>
          <div className={styles.call}>
            <div className={clsx(styles.phone, [styles.darkPhone, isMainPage])}>
              <CallIcon/>
              <a className={clsx(styles.link, [styles.darkLink, isMainPage])} href="tel:+91233455555">+ 9 123 345 55
                55</a>
            </div>
            <div className={clsx(styles.phone, [styles.darkPhone, isMainPage])}>
              <MailIcon/>
              <a className={clsx(styles.link, [styles.darkLink, isMainPage])}
                 href="mailto:info@globalforce.io">info@globalforce.io</a>
            </div>
          </div>

          <div className={clsx(styles.iconBox, [styles.darkIconBox, isMainPage])}>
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
