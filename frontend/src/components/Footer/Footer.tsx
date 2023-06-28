import { forwardRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { Button } from "components";
import { clsx } from "library/clsx";
import { ReactComponent as MailIcon } from "../../assets/icons/mailIcon.svg";
import { ReactComponent as CallIcon } from "../../assets/icons/callIcon.svg";
import { ReactComponent as TelegramIcon } from "../../assets/icons/telegramIcon.svg";
import { ReactComponent as MediumIcon } from "../../assets/icons/mediumIcon.svg";
import { ReactComponent as TwitterIcon } from "../../assets/icons/twitterIcon.svg";
import { ReactComponent as InstagramIcon } from "../../assets/icons/instagramIcon.svg";
import { ReactComponent as DiscordIcon } from "../../assets/icons/discordIcon.svg";
import { ReactComponent as LogoIcon } from "../../assets/icons/logoFooterIcon.svg";
// import MediumIcon from '../../assets/icons/mediumIcon.svg'
// import TelegramIcon from '../../assets/icons/telegramIcon.svg'
import { FDate } from "../../library/FDate";

import styles from "./Footer.module.sass";

export type TFooterProps = TForwardProps<{}, 'div'>;

export const Footer = forwardRef<HTMLDivElement, TFooterProps>(
  (
    {
      className,
      ...props
    },
    ref
  ) => {
    const location = useLocation()
    const navigate = useNavigate()

    const isMainPage = location.pathname === '/'

    return (
      <div
        ref={ref}
        className={clsx(styles.container, [styles.dark, isMainPage])}
        {...props}
      >
        <div className={styles.content}>
          <div className={styles.chapter}>/contacts</div>
          <div className={styles.line}/>

          <div className={styles.contacts}>

            <div className={styles.getConsultation}>
              <h3 className={styles.title}>If you need more information, then write to us and we will help you</h3>
              <Button isLight={isMainPage} className={styles.button}>get a consultation</Button>
            </div>

            <div className={styles.menu}>

              <div className={styles.links}>
                <div className={styles.call}>
                  <div className={clsx(styles.phone, [styles.darkPhone, isMainPage])}>
                    <CallIcon/>
                    <a className={clsx(styles.link, [styles.darkLink, isMainPage])} href="tel:+91233455555">+ 9 123 345
                      55 55</a>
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

              <div className={clsx(styles.nav, [styles.darkNav, isMainPage])}>
                <div className={styles.navBlock}>
                  <a onClick={() => navigate('/dashboard')}>Дашборд</a>
                  <a onClick={() => navigate('/producers')}>Продюсеры</a>
                  <a>FAQ</a>
                  <a>Личный кабинет</a>
                </div>

                <div className={styles.navBlock}>
                  <a>Кошелек</a>
                  <a>NFT</a>
                  <a>App Store</a>
                  <a>Мосты</a>
                </div>
              </div>

            </div>

          </div>

          <div className={clsx(styles.footer, [styles.darkFooter, isMainPage])}>
            <LogoIcon/>
            <div className={styles.policy}>
              <a>Private Policy</a>
              <a>Terms of use</a>
            </div>
            <div className={styles.date}>{new FDate().format('YYYY')}</div>
          </div>

          <div className={styles.underFooter}>
            <a>Private Policy</a>
            <a>Term of use</a>
          </div>

        </div>
      </div>
    );
  }
);
