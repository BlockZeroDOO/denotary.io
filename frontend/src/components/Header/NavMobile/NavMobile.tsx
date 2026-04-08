import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import { clsx } from "library";
import { ReactComponent as DashboardIcon } from "icons/dashboardIcon.svg";
import { ReactComponent as WalletIcon } from "icons/walletIcon.svg";
import { ReactComponent as TickIcon } from "icons/tickIcon.svg";
import { ReactComponent as DevIcon } from "icons/devIcon.svg";
import { ReactComponent as MailIcon } from "icons/mailIcon.svg";
import { ReactComponent as TelegramIcon } from "icons/telegramIcon.svg";
import { ReactComponent as XIcon } from "icons/xIcon.svg";
import { ReactComponent as LinkedinIcon } from "icons/linkedinIcon.svg";
import { BookOutlined } from "@ant-design/icons";

import styles from "./NavMobile.module.sass";
import { DEVELOPER_PORTAL_URL, EXPLORER_URL, WIKI_URL } from "constants/urls";

export const NavMobile = () => {
  const [open, setOpen] = useState(false);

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

          <a
            className={clsx(styles.navItem, [styles.dark, isDark])}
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
