import { forwardRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { Button } from "components";
import { clsx, FDate } from "library";
import { ReactComponent as MailIcon } from "icons/mailIcon.svg";
import { ReactComponent as CallIcon } from "icons/callIcon.svg";
import { ReactComponent as TelegramIcon } from "icons/telegramIcon.svg";
import { ReactComponent as MediumIcon } from "icons/mediumIcon.svg";
import { ReactComponent as TwitterIcon } from "icons/twitterIcon.svg";
import { ReactComponent as InstagramIcon } from "icons/instagramIcon.svg";
import { ReactComponent as DiscordIcon } from "icons/discordIcon.svg";
import { ReactComponent as LogoIcon } from "icons/logoFooterIcon.svg";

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

    const isDark = location.pathname === '/' || location.pathname === '/404'

    return (
      <div
        ref={ref}
        className={clsx(styles.container, [styles.dark, isDark])}
        {...props}
      >
        <div className={styles.content}>
          <div className={styles.chapter}>/contacts</div>
          <div className={styles.line}/>

          <div className={styles.contacts}>

            <div className={styles.getConsultation}>
              <h3 className={styles.title}>If you need more information, then write to us and we will help you</h3>
              <Button isLight={isDark} className={styles.button}>get a consultation</Button>
            </div>

            <div className={styles.menu}>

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
                    <MailIcon style={{ flex: '1 0 auto' }}/>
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

              <div className={clsx(styles.nav, [styles.darkNav, isDark])}>
                <div className={clsx(styles.navBlock, [styles.darkNav, isDark])}>
                  <a
                    href={'/dashboard'}
                    onClick={(event) => {
                      event.preventDefault()
                      navigate('dashboard')
                      window.scrollTo(0, 0)
                    }}
                  >
                    Dashboard
                  </a>
                  <a
                    href={'/producers'}
                    onClick={(event) => {
                      event.preventDefault()
                      navigate('producers')
                      window.scrollTo(0, 0)
                    }}
                  >
                    Producers
                  </a>
                  <a>FAQ</a>
                  {/*<a>Account</a>*/}
                </div>

                <div className={clsx(styles.navBlock, [styles.darkNav, isDark])}>
                  <a>Wallet</a>
                  <a>NFT</a>
                  {/*<a>App Store</a>*/}
                  {/*<a>Bridges</a>*/}
                </div>
              </div>

            </div>

          </div>

          <div className={clsx(styles.footer, [styles.darkFooter, isDark])}>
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
