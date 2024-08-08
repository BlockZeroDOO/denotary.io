import React, { forwardRef, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { ClickAwayListener } from "@mui/base";
import { Modal } from "@mui/material";
import { QRCodeSVG } from "qrcode.react";

import { Navigation } from "./Navigation";
import { NavMobile } from "./NavMobile";

import { Container, Search } from "components";
import { clsx } from "library";
import { setSocket } from "utils";
import { RootState, setConnected, setTransactionResponse } from "store";
import { ReactComponent as SearchIcon } from "icons/searchIcon.svg";
import { ReactComponent as FingerscanIcon } from "icons/fingerscanIcon.svg";
import { ReactComponent as VerifiedLight } from "icons/verifiedLight.svg";
import { ReactComponent as VerifiedDark } from "icons/verifiedDark.svg";
import { ReactComponent as UnverifiedLight } from "icons/unverifiedLight.svg";
import { ReactComponent as UnverifiedDark } from "icons/unverifiedDark.svg";
import { ReactComponent as LogoIconLight } from 'icons/logoIconLight.svg'
import { ReactComponent as LogoIconDark } from 'icons/logoIconDark.svg'
import { ReactComponent as RefreshIcon } from 'icons/refreshIcon.svg'
import { ReactComponent as WalletConnectedImg } from 'img/walletConnectedImg.svg'
import { ReactComponent as WalletDisconnectedImg } from 'img/walletDisconnectedImg.svg'

import styles from "./Header.module.sass";

let socket: WebSocket | null = null

export type THeaderProps = TForwardProps<{}, 'div'>;

export const Header = forwardRef<HTMLDivElement, THeaderProps>(
  (
    {
      className,
      ...props
    },
    ref
  ) => {
    const [visibleSearch, setVisibleSearch] = useState(false)
    const [connectionStatus, setConnectionStatus] = useState<'off' | 'ready' | 'active' | 'canReconnect'>('off')
    const [lastMessage, setLastMessage] = useState<any>(null)
    const [appURL, setAppURL] = useState('')
    const [modalOpen, setModalOpen] = useState(false)
    const [walletId, setWalletId] = useState('')
    const [timer, setTimer] = useState(0)
    const [timeoutId, setTimeoutId] = useState<any>()

    const location = useLocation()
    const navigate = useNavigate()

    const dispatch = useDispatch()
    const info = useSelector((state: RootState) => state.info.info)

    let existWalletId = localStorage.getItem('walletId')
    const verified = localStorage.getItem('verified')

    const connectWS = () => {
      if (socket && socket.readyState === WebSocket.OPEN) {
        setModalOpen(true)
        return;
      }

      const baseurl = info?.network === 'mainnet' ? 'globalforce.io/wss' : 'dev.globalforce.io/wss'

      if (existWalletId) {
        socket = new WebSocket(`wss://${baseurl}?walletID=${existWalletId}`)
      } else {
        socket = new WebSocket(`wss://${baseurl}`)
        setModalOpen(true)
      }

      setSocket(socket)

      socket.onopen = () => {
        setConnectionStatus('ready')
      }

      socket.onmessage = (event) => {
        const message = JSON.parse(event.data);
        setLastMessage(message)
      }

      socket.onclose = (event) => {
        setConnectionStatus('off')
        dispatch(setConnected(false))

        switch (event.reason) {
          case "WalletID not Exist":
            setModalOpen(false)
            localStorage.removeItem('walletId')
            localStorage.removeItem('account')
            localStorage.removeItem('verified')
            break

          case "WalletDisconnected":
            setModalOpen(false)
            localStorage.removeItem('walletId')
            localStorage.removeItem('account')
            localStorage.removeItem('verified')
            break

          case "WalletConnectTimeOut":
            localStorage.removeItem('walletId')
            localStorage.removeItem('account')
            localStorage.removeItem('verified')
            break

          case "Dispose":
            localStorage.removeItem('walletId')
            localStorage.removeItem('account')
            localStorage.removeItem('verified')
            existWalletId = null
            clearTimeout(timeoutId)
            connectWS()
            break

          default:
            connectWS()
        }
      }

      socket.onerror = () => {
        connectWS()
      }
    }

    const makeTimer = (timer: number) => {
      let timestamp = timer

      const minutes = Math.floor(timestamp / 60) % 60
      timestamp -= minutes * 60
      const seconds = timestamp % 60

      let final = ''
      final += `${("0" + minutes).slice(-2)}:${("0" + seconds).slice(-2)}`
      return final
    }

    const makeModal = () => {
      if (connectionStatus === 'active') {
        return (
          <div className={styles.modalContent}>
            <div className={styles.mainContent}>
              <WalletConnectedImg className={styles.img}/>

              <p className={styles.modalText}>Wallet is already connected to the site, but if you want to create a new
                connection, you can click below</p>
            </div>

            <div className={styles.buttonBox} style={{ marginTop: '20px' }}>
              <button
                className={styles.modalButton}
                onClick={() => {
                  clearTimeout(timeoutId)
                  socket?.close()
                }}
              >
                New Connection
              </button>
            </div>
          </div>
        )

      } else if (connectionStatus === 'canReconnect') {
        return (
          <div className={styles.modalContent}>
            <div className={styles.mainContent}>
              <WalletDisconnectedImg className={styles.img}/>

              {timer > 0 && <p className={styles.timer}>{makeTimer(timer)}</p>}

              <p className={styles.modalText}>GlobalForce wallet lost connection. Please open your app before the timer
                expires, otherwise the connection will be permanently terminated.</p>
            </div>

            <div className={styles.buttonBox}>
              <a className={styles.modalButton} href='globalforcewallet://globalforce.io/app/'>Open App</a>

              <button
                className={styles.modalButton}
                onClick={() => {
                  clearTimeout(timeoutId)
                  socket?.close()
                }}
              >
                New Connection
              </button>
            </div>
          </div>
        )

      } else {
        return (
          <div className={styles.modalContent}>
            <div className={styles.mainContent}>
              {appURL.length > 0 && <QRCodeSVG value={appURL} className={styles.qrCode}/>}

              {timer > 0
                ? <p className={styles.timer}>{makeTimer(timer)}</p>
                : <div className={styles.refresh} onClick={connectWS}>
                  refresh QR-code
                  <RefreshIcon className={styles.icon}/>
                </div>
              }

              <p className={styles.modalText}>We have developed a decentralized exchange smart</p>
            </div>

            <div className={styles.buttonBox} style={{ marginTop: '20px' }}>
              <a className={styles.modalButton} href={appURL}>Open App</a>
            </div>
          </div>
        )
      }
    }

    useEffect(() => {
      if (lastMessage !== null) {
        switch (lastMessage.action) {
          case 'WalletIdCreated':
            setConnectionStatus('ready')
            dispatch(setConnected(false))
            localStorage.removeItem('verified')
            setWalletId(lastMessage.args.WalletId)

            const url = `globalforcewallet://globalforce.io/app/relay?relayID=${lastMessage.args.RelayId}&walletID=${lastMessage.args.WalletId}&network=${info?.network}`
            setAppURL(url)

            const lifeTime = lastMessage.args.WalletLifeTime - Date.now() / 1000
            setTimer(Math.trunc(lifeTime))
            break

          case 'WalletConnected':
            setConnectionStatus('active')
            clearTimeout(timeoutId)
            dispatch(setConnected(true))
            localStorage.setItem('walletId', walletId)
            localStorage.setItem('account', lastMessage.args.Acc)
            localStorage.setItem('verified', lastMessage.args.verify)
            break

          case 'WalletDisconnectedCanReconnect':
            setConnectionStatus('canReconnect')
            dispatch(setConnected(false))
            clearTimeout(timeoutId)

            const reconnectTime = lastMessage.args.WalletLifeTime - Date.now() / 1000
            setTimer(Math.trunc(reconnectTime))
            break

          case 'DappReconnected':
            setConnectionStatus('active')
            dispatch(setConnected(true))
            break

          case 'WalletReconnected':
            setConnectionStatus('active')
            dispatch(setConnected(true))
            break

          case "JsonInvalid":
            break

          case "MessagefromWallet":
            dispatch(setTransactionResponse(lastMessage.args))
            break

          default:
        }
      }
    }, [lastMessage])

    useEffect(() => {
      if (timer > 0) {
        const timeout = setTimeout(() => {
          setTimer(timer - 1)
        }, 1000)
        setTimeoutId(timeout)
      } else {
        clearTimeout(timeoutId)
      }
    }, [timer])

    useEffect(() => {
      setModalOpen(false)
      if (existWalletId) {
        connectWS()
      }
    }, [])

    const isDark = location.pathname === '/' || location.pathname === '/404'
    const tablet = 768
    const midWidth = 9921

    return (
      <div
        ref={ref}
        className={clsx(styles.header, [styles.dark, isDark], className)}
        {...props}
      >
        <Container className={styles.container}>
          <a
            className={styles.logo}
            onClick={() => {
              navigate('/')
              window.scrollTo(0, 0)
            }}
          >
            {isDark ?
              <LogoIconLight/>
              :
              <LogoIconDark/>
            }
          </a>

          {visibleSearch && screen.width >= midWidth
            ?
            <ClickAwayListener onClickAway={() => setVisibleSearch(false)}>
              <Search/>
            </ClickAwayListener>
            :
            <Navigation/>
          }

          {visibleSearch && (screen.width < midWidth && screen.width >= tablet)
            ?
            <ClickAwayListener onClickAway={() => setVisibleSearch(false)}>
              <Search/>
            </ClickAwayListener>
            :
            <NavMobile/>
          }


          <div className={styles.actionBox}>
            <SearchIcon
              className={clsx(styles.actionIcon, styles.searchIcon, [styles.darkSearch, isDark])}
              onClick={() => setVisibleSearch(!visibleSearch)}
            />
            <FingerscanIcon
              className={clsx(
                styles.actionIcon,
                styles.fingerscanIcon,
                [styles.ready, (connectionStatus === 'ready' || connectionStatus === 'canReconnect')],
                [styles.active, connectionStatus === 'active'],
              )}
              onClick={connectWS}
            />
            {connectionStatus === 'active' &&
                <div>
                  {verified === 'true'
                    ? <div className={styles.verified}>{isDark ? <VerifiedLight/> : <VerifiedDark/>}</div>
                    : <div className={styles.verified}>{isDark ? <UnverifiedLight/> : <UnverifiedDark/>}</div>
                  }
                </div>
            }
          </div>

          {visibleSearch && screen.width < tablet &&
              <div className={styles.searchMobile}>
                  <ClickAwayListener onClickAway={() => setVisibleSearch(false)}>
                      <Search/>
                  </ClickAwayListener>
              </div>
          }
        </Container>

        <Modal open={modalOpen} disableEnforceFocus>
          <div className={styles.modal}>
            {makeModal()}

            <button className={styles.closeButton} onClick={() => setModalOpen(false)}/>
          </div>
        </Modal>

      </div>
    );
  }
);
