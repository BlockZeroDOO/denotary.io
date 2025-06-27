import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import { clsx } from "library";
import { RootState } from "store";
import { ReactComponent as DashboardIcon } from "icons/dashboardIcon.svg";
import { ReactComponent as WalletIcon } from "icons/walletIcon.svg";
import { ReactComponent as TickIcon } from "icons/tickIcon.svg";
import { ReactComponent as BridgesIcon } from "icons/bridgesIcon.svg";
import { ReactComponent as DevIcon } from "icons/devIcon.svg";
import { ReactComponent as SwapIcon } from "icons/exchangeSwap.svg";
import { ReactComponent as NftMarketIcon } from "icons/nftMarket.svg";

import styles from "./Navigation.module.sass";
import { NFT_MARKET } from "constants/routes";

export const Navigation = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const testnet = useSelector((state: RootState) => state.info.testnet)

  const isDark = location.pathname === '/' || location.pathname === '/404'
  const isDashboard = location.pathname === '/dashboard'
  const isProducers = location.pathname === '/producers'
  const isWallet = location.pathname === '/wallet'
  const isDevelop = location.pathname === '/develop'
  const isBridges = location.pathname === '/bridges'
  const isSwap = location.pathname === '/swap'
  const isNftMarket = location.pathname === `/${NFT_MARKET}`

  return (
    <nav
      className={clsx(
        styles.container,
        [styles.dark, isDark],
        [styles.containerTN, testnet]
      )}
    >
      <a
        className={clsx(
          styles.navItem,
          testnet ? [styles.activeTN, isDashboard] : [styles.active, isDashboard],
          [styles.navItemTN, testnet]
        )}
        href={'/dashboard'}
        onClick={(event) => {
          event.preventDefault()
          navigate('/dashboard')
          window.scrollTo(0, 0)
        }}
      >
        <DashboardIcon className={styles.icon}/> Dashboard
      </a>

      {
        testnet
          ?
            <a
              className={clsx(
                styles.navItem,
                [styles.navItemTN]
              )}
              target="_blank"
              rel="noreferrer noopener"
              href="https://globalforce.io/wallet"
            ><WalletIcon className={styles.icon}/> Wallet</a>
          :
          <a
            className={clsx(
              styles.navItem,
              [styles.active, isWallet]
            )}
            href={'/wallet'}
            onClick={(event) => {
              event.preventDefault()
              navigate('/wallet')
              window.scrollTo(0, 0)
            }}
          ><WalletIcon className={styles.icon}/> Wallet</a>
      }

      <a
        className={clsx(
          styles.navItem,
          testnet ? [styles.activeTN, isProducers] : [styles.active, isProducers],
          [styles.navItemTN, testnet]
        )}
        href={'/producers'}
        onClick={(event) => {
          event.preventDefault()
          navigate('/producers')
          window.scrollTo(0, 0)
        }}
      >
        <TickIcon className={styles.icon}/> Producers
      </a>

      {/*<a*/}
      {/*  className={clsx(*/}
      {/*    styles.navItem,*/}
      {/*    testnet ? [styles.activeTN, isNftMarket] : [styles.active, isNftMarket],*/}
      {/*    [styles.navItemTN, testnet]*/}
      {/*  )}*/}
      {/*  href={NFT_MARKET}*/}
      {/*  onClick={(event) => {*/}
      {/*    event.preventDefault()*/}
      {/*    navigate(NFT_MARKET)*/}
      {/*    window.scrollTo(0, 0)*/}
      {/*  }}*/}
      {/*>*/}
      {/*  <NftMarketIcon className={styles.icon}/>NFT*/}
      {/*</a>*/}

      {!testnet &&
          <a
              className={clsx(styles.navItem, [styles.active, isBridges])}
              href="/bridges"
              onClick={(event) => {
                event.preventDefault()
                navigate('/bridges')
                window.scrollTo(0, 0)
              }}
          >
              <BridgesIcon className={styles.icon}/> Bridges</a>}

      {testnet &&
          <a
              className={clsx(styles.navItem, styles.navItemTN, [styles.activeTN, isDevelop])}
              href="/develop"
              onClick={(event) => {
                event.preventDefault()
                navigate('/develop')
                window.scrollTo(0, 0)
              }}
          >
              <DevIcon className={styles.icon}/> Develop
          </a>
      }

      <a
        className={clsx(
          styles.navItem,
          testnet ? [styles.activeTN, isSwap] : [styles.active, isSwap],
          [styles.navItemTN, testnet]
        )}
        href={'/swap'}
        onClick={(event) => {
          event.preventDefault()
          navigate('/swap')
          window.scrollTo(0, 0)
        }}
      >
        <SwapIcon className={styles.icon}/> Swap
      </a>
    </nav>
  )
}
