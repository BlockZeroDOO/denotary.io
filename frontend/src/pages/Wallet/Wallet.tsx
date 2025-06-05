import React from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import walletCover from 'img/walletCover.png'
import appImg from 'img/appImg.png'
import { ReactComponent as PlayMarket } from 'icons/playMarket.svg'
import { ReactComponent as AppStore } from 'icons/appStore.svg'
import { ReactComponent as Apple } from 'icons/apple.svg'
import { ReactComponent as Windows } from 'icons/windows.svg'
import { ReactComponent as GalaxyStore } from 'icons/galaxystore.svg'

import styles from "./Wallet.module.sass";

export const WalletPage = () => {
  const navigate = useNavigate()

  const notify = () => toast.info("Coming soon", { position: 'top-right' });

  return (
    <div className={styles.container}>
      <div className={styles.coverBlock}>
        <div className={styles.textBlock}>
          <p className={styles.section}>About us</p>

          <div className={styles.coverTitle}>
            <span style={{ color: 'var(--activeColor)' }}>Global Force</span> – Blockchain infrastructure for
            decentralized applications
          </div>
        </div>

        <img src={walletCover} alt='cover' className={styles.coverImg}/>
      </div>

      <div className={styles.descBlock}>
        <div className={styles.info}>
          <p className={styles.infoTitle}>WEB3 Wallet for you</p>

          <p className={styles.infoText}>Available as a desktop and a mobile app, GlobalForce Wallet equips you with a
            key vault, secure login, FT wallet and more—everything you need to manage
            your digital assets.</p>
        </div>

        <div className={styles.line}/>

        <div className={styles.content}>
          <img className={styles.contentImg} src={appImg} alt='app'/>

          <div className={styles.cards}>
            <div className={styles.card}>
              <p className={styles.cardTitle}>Take control of your connections</p>
              <p className={styles.cardText}>GlobalForce Wallet provides a simple and secure way to connect to
                blockchain-based applications. You control your connections to dapps, use white lists of actions, and
                control all transactions.</p>
            </div>

            <div className={styles.card}>
              <p className={styles.cardTitle}>Take control of your safety</p>
              <p className={styles.cardText}>You do not provide the developers with any personal information. Keys are
                generated on your device. Your private keys are stored on your device only in encrypted form and are
                never transmitted over the network.</p>
            </div>

            {/*<div className={styles.card}>*/}
            {/*  <p className={styles.cardTitle}>Take control of your trading</p>*/}
            {/*  <p className={styles.cardText}>GlobalForce Wallet has a built-in decentralized exchange interface.*/}
            {/*    GlobalForce DEX is fast and reliable. The built-in interface of the NFTs store allows you to buy and*/}
            {/*    sell assets of this type.</p>*/}
            {/*</div>*/}
          </div>
        </div>
      </div>

      <div className={styles.installBlock}>
        <div className={styles.apps}>
          <p className={styles.title}>install the application</p>

          <div className={styles.iconsBlock}>
            <a onClick={notify} className={styles.icon}><PlayMarket/></a>
            <a
              href='https://apps.apple.com/app/globalforce-wallet/id6470780283'
              target="_blank"
              rel="noreferrer noopener"
              className={styles.icon}
            >
              <AppStore/>
            </a>
            <a onClick={notify} className={styles.icon}><Apple/></a>
            <a
              href='https://apps.microsoft.com/detail/9mvv1pcs6js7?ocid=pdpshare&hl=en-us&gl=US'
              target="_blank"
              rel="noreferrer noopener"
              className={styles.icon}
            >
              <Windows/>
            </a>
            <a
              href='https://apps.samsung.com/appquery/appDetail.as?appId=com.globalforcewallet.app'
              target="_blank"
              rel="noreferrer noopener"
              className={styles.icon}
            >
              <GalaxyStore/>
            </a>
          </div>
        </div>

        <div className={styles.links}>
          <a
            className={styles.changelogLink}
            href={'/changelog'}
            onClick={(event) => {
              event.preventDefault()
              navigate('/changelog')
              window.scrollTo(0, 0)
            }}
          >GlobalForce Changelog Wallet Documentation</a>
          <a
            className={styles.wikiLink}
            href='https://wiki.globalforce.io/en/'
            target="_blank"
            rel="noreferrer noopener"
          >WIKI</a>
        </div>
      </div>
    </div>
  )
}
