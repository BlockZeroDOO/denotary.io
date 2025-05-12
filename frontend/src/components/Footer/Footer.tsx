import React, { forwardRef, useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { Modal } from "@mui/material";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

import { Button, Input, ModalWindow, Textarea } from "components";
import { clsx, FDate } from "library";
import { RootState } from "store";
import { ReactComponent as MailIcon } from "icons/mailIcon.svg";
import { ReactComponent as TelegramIcon } from "icons/telegramIcon.svg";
import { ReactComponent as XIcon } from "icons/xIcon.svg";
import { ReactComponent as LinkedinIcon } from "icons/linkedinIcon.svg";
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
    const [open, setOpen] = useState(false)
    const [company, setCompany] = useState('')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [comment, setComment] = useState('')
    const [token, setToken] = useState<string>('')
    const [success, setSuccess] = useState(false)
    const [error, setError] = useState(false)

    const location = useLocation()
    const navigate = useNavigate()

    const { executeRecaptcha } = useGoogleReCaptcha();

    const testnet = useSelector((state: RootState) => state.info.testnet)

    const handleReCaptchaVerify = useCallback(async () => {
      if (!executeRecaptcha) {
        return;
      }

      const token = await executeRecaptcha('signup');
      setToken(token)
    }, [executeRecaptcha]);

    useEffect(() => {
      handleReCaptchaVerify();
    }, [handleReCaptchaVerify]);

    const sendData = async () => {
      if (token.length > 0) {
        const data = {
          reCaptchaToken: token,
          name,
          companyName: company,
          email,
          phone,
          msg: comment

        }

        await fetch('https://globalforce.io/mailapi/SendMail', {
          method: "POST",
          body: JSON.stringify(data),
          headers: {
            "Content-type": "application/json",
          },
        })
          .then((r) => {
            setCompany('')
            setName('')
            setPhone('')
            setEmail('')
            setComment('')
            setSuccess(true)
          })
          .catch((err) => {
            handleReCaptchaVerify()
            setError(true)
          })
      } else {
        return
      }
    }

    const isDark = location.pathname === '/' && !testnet || location.pathname === '/404'

    return (
      <div
        ref={ref}
        className={clsx(styles.container, [styles.dark, isDark])}
        {...props}
      >
        <Modal open={open} disableEnforceFocus>
          <ModalWindow
            onClose={() => {
              setOpen(false)
              setSuccess(false)
              setError(false)
            }}
            title={success ? '' : 'Get a consultation'}
          >
            <div className={styles.modal}>
              {success
                ?
                <div className={styles.success}>
                  <div className={styles.iconWrap}>
                    <div className={styles.iconCheckMark}/>
                  </div>
                  <p className={styles.successText}>The message has been sent successfully</p>
                </div>
                :
                <form
                  className={styles.form}
                  onSubmit={(e) => {
                    e.preventDefault()
                    setError(false)
                    sendData()
                  }}
                >
                  <div className={styles.input}>
                    <Input value={company} onChange={(e) => setCompany(e.target.value)} placeholder='Company name'/>
                  </div>
                  <div className={styles.input}>
                    <Input value={name} onChange={(e) => setName(e.target.value)} placeholder='Your name'/>
                  </div>
                  <div className={styles.input}>
                    <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder='E-mail'/>
                  </div>
                  <div className={styles.input}>
                    <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder='Phone'/>
                  </div>
                  <div className={styles.input}>
                    <Textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder='Comment'/>
                  </div>

                  <Button type={"submit"}>Send Message</Button>

                  {error && <p className={styles.error}>Error: no email has been entered</p>}
                </form>
              }
            </div>
          </ModalWindow>
        </Modal>

        <div className={styles.content}>
          <div className={styles.chapter}>/contacts</div>
          <div className={styles.line}/>

          <div className={styles.contacts}>

            <div className={styles.consultation} id='contact'>
              <h3 className={styles.title}>If you need more information, then write to us and we will help you</h3>
              <Button isLight={isDark} className={styles.button} onClick={() => {
                if (!testnet) {
                  setOpen(true)
                }
              }}
              >get a consultation</Button>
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
                >Dashboard</a>
                <a
                  href={'/producers'}
                  onClick={(event) => {
                    event.preventDefault()
                    navigate('producers')
                    window.scrollTo(0, 0)
                  }}
                >Producers</a>
                <a
                  href='https://wiki.globalforce.io/en/'
                  target="_blank"
                  rel="noreferrer noopener"
                >WIKI</a>
              </div>

              <div className={clsx(styles.navBlock, [styles.darkNav, isDark])}>
                {
                  testnet
                    ?
                    <a
                      target="_blank"
                      rel="noreferrer noopener"
                      href="https://globalforce.io/wallet"
                    >Wallet</a>
                    :
                    <a
                      href={'/wallet'}
                      onClick={(event) => {
                        event.preventDefault()
                        navigate('/wallet')
                        window.scrollTo(0, 0)
                      }}
                    >Wallet</a>
                }
                <a
                  href={'/account/gf.nft'}
                  onClick={(event) => {
                    event.preventDefault()
                    navigate('/account/gf.nft')
                    window.scrollTo(0, 0)
                  }}
                >NFT</a>
                <a
                  href={'/changelog'}
                  onClick={(event) => {
                    event.preventDefault()
                    navigate('/changelog')
                    window.scrollTo(0, 0)
                  }}
                >Changelog</a>
              </div>
            </div>

            <div className={styles.links}>
              <div className={clsx(styles.mail, [styles.darkMail, isDark])}>
                <MailIcon style={{ flex: '1 0 auto' }}/>
                <a
                  className={clsx(styles.link, [styles.darkLink, isDark])}
                  href="mailto:info@swisstechcapital.com"
                >
                  info@swisstechcapital.com
                </a>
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

          <div className={clsx(styles.footer, [styles.darkFooter, isDark])}>
            <LogoIcon/>
            <div className={styles.policy}>
              <a
                href={'/policy'}
                onClick={(event) => {
                  event.preventDefault()
                  navigate('/policy')
                  window.scrollTo(0, 0)
                }}
              >Private Policy</a>
              <a
                href={'/terms'}
                onClick={(event) => {
                  event.preventDefault()
                  navigate('/terms')
                  window.scrollTo(0, 0)
                }}
              >Terms of use</a>
              <a
                href={'/disclaimer'}
                onClick={(event) => {
                  event.preventDefault()
                  navigate('/disclaimer')
                  window.scrollTo(0, 0)
                }}
              >Disclaimer</a>
            </div>
            <div className={styles.date}>{new FDate().format('YYYY')}</div>
          </div>

          <div className={styles.underFooter}>
            <a
              href={'/policy'}
              onClick={(event) => {
                event.preventDefault()
                navigate('/policy')
                window.scrollTo(0, 0)
              }}
            >Private Policy</a>
            <a
              href={'/terms'}
              onClick={(event) => {
                event.preventDefault()
                navigate('/terms')
                window.scrollTo(0, 0)
              }}
            >Term of use</a>
            <a
              href={'/disclaimer'}
              onClick={(event) => {
                event.preventDefault()
                navigate('/disclaimer')
                window.scrollTo(0, 0)
              }}
            >Disclaimer</a>
          </div>

        </div>
      </div>
    );
  }
);
