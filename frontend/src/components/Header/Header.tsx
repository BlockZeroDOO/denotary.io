import React, { forwardRef, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { ClickAwayListener } from "@mui/base";
import { Modal } from "@mui/material";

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

import { Navigation } from "./Navigation";
import { NavMobile } from "./NavMobile";
import { Active, CanReconnect, Connect } from "./ModalContent";
import { makeTimer } from "./utils";
import { MAINNET_URL, TESTNET_URL } from "./config";

import styles from "./Header.module.sass";

export let socket: WebSocket | null = null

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
    const [timer, setTimer] = useState(0)
    const [timeoutId, setTimeoutId] = useState<any>()

    const location = useLocation()
    const navigate = useNavigate()

    const dispatch = useDispatch()
    const info = useSelector((state: RootState) => state.info.info)
    const testnet = useSelector((state: RootState) => state.info.testnet)

    const verified = localStorage.getItem('verified')

    const connectWS = () => {
      if (socket && socket.readyState === WebSocket.OPEN) {
        setModalOpen(true)
        return;
      }
      const baseurl = testnet ? TESTNET_URL : MAINNET_URL

      let existWalletId = localStorage.getItem('walletId')
      let network = localStorage.getItem('network')

      if (existWalletId && network) {
        const reconnectUrl = network === 'testnet' ? TESTNET_URL : MAINNET_URL
        socket = new WebSocket(`wss://${reconnectUrl}?walletID=${existWalletId}`)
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
            localStorage.removeItem('network')
            break

          case "WalletDisconnected":
            setModalOpen(false)
            localStorage.removeItem('walletId')
            localStorage.removeItem('account')
            localStorage.removeItem('verified')
            localStorage.removeItem('network')
            break

          case "WalletConnectTimeOut":
            localStorage.removeItem('walletId')
            localStorage.removeItem('account')
            localStorage.removeItem('verified')
            localStorage.removeItem('network')
            break

          case "Dispose":
            localStorage.removeItem('walletId')
            localStorage.removeItem('account')
            localStorage.removeItem('verified')
            localStorage.removeItem('network')
            existWalletId = null
            clearTimeout(timeoutId)
            connectWS()
            break

          default:
        }
      }
    }

    const makeModal = () => {
      if (connectionStatus === 'active') {
        return <Active timeoutId={timeoutId}/>
      } else if (connectionStatus === 'canReconnect') {
        return <CanReconnect timer={timer} makeTimer={makeTimer} timeoutId={timeoutId}/>
      } else {
        return <Connect appURL={appURL} timer={timer} makeTimer={makeTimer} connectWS={connectWS}/>
      }
    }

    useEffect(() => {
      if (lastMessage !== null) {
        switch (lastMessage.action) {
          case 'WalletIdCreated':
            setConnectionStatus('ready')
            dispatch(setConnected(false))
            localStorage.removeItem('verified')
            localStorage.setItem('walletId', lastMessage.args.WalletId)
            localStorage.setItem('network', info?.network ?? 'mainnet')

            const url = `globalforcewallet://globalforce.io/app/relay?relayID=${lastMessage.args.RelayId}&walletID=${lastMessage.args.WalletId}&network=${info?.network}`
            setAppURL(url)

            const lifeTime = lastMessage.args.WalletLifeTime - Date.now() / 1000
            setTimer(Math.trunc(lifeTime))
            break

          case 'WalletConnected':
            setConnectionStatus('active')
            clearTimeout(timeoutId)
            dispatch(setConnected(true))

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
            setConnectionStatus('canReconnect')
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
      return () => clearTimeout(timeoutId);
    }, [timer])

    useEffect(() => {
      setModalOpen(false)
      let existWalletId = localStorage.getItem('walletId')
      if (existWalletId) {
        connectWS()
      }
    }, [])

    const isDark = location.pathname === '/' && !testnet || location.pathname === '/404'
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
            {testnet && <span className={styles.logoText}>testnet</span>}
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
