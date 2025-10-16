import React from "react";

import { ReactComponent as LogoIcon } from 'icons/logoIconLight.svg'
import { ReactComponent as GlobalIcon } from 'icons/global.svg'
import { ReactComponent as MonitorIcon } from 'icons/monitor-mobbile.svg'
import { ReactComponent as BZlogo } from 'img/bz_logo.svg'
import get_it_google_play from 'img/get_it_google_play.png'
import apple from 'img/apple.png'
import windows from 'img/windows.png'
import macOS from 'img/macOS.png'
import galaxyStore from 'img/galaxyStore.png'

import styles from "./Wallet.module.sass";
import { useScreenSize } from "hooks/useScreenSize";

export const WalletPage = () => {

  const isMoreThanTablet = useScreenSize(767)
  return (
    <div className={styles.container}>
      <div className={styles.coverBlock}>
        <div className={styles.textBlock}>

          <div className={styles.coverTitle}>
            <span style={{ color: 'var(--activeColor)' }}>Global Force</span> – Blockchain
            {`\ninfrastructure for decentralized applications`}
          </div>
        </div>
      </div>

      <div className={styles.downloadWrapper}>
        <div className={styles.download}>
          <div className={styles.gf}>
            <div className={styles.info}>
              <div className={styles.logo}>
                <LogoIcon width={120} />
                Global Force Wallet
              </div>
              <div className={styles.platforms}>
                <div><GlobalIcon /> English</div>
                <div style={{ whiteSpace: 'pre' }}><MonitorIcon /> {`Android, IOS,\nWindows`}</div>
              </div>
            </div>

            <div className={styles.stores}>
              Download
              <div>
                <div>
                <a
                  href='https://apps.samsung.com/appquery/appDetail.as?appId=com.globalforcewallet.app'
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <img src={galaxyStore} alt="galaxy store" />
                </a>
                  <a
                    href='https://apps.apple.com/app/globalforce-wallet/id6470780283'
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <img src={apple} alt="aplle store" />
                  </a>
                </div>
                <a
                  href='https://apps.apple.com/app/globalforce-wallet/id6470780283'
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <img src={macOS} alt="apple store" />
                </a>
                <a
                  href='https://apps.microsoft.com/detail/9mvv1pcs6js7?ocid=pdpshare&hl=en-us&gl=US'
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <img src={windows} alt="microsoft store" />
                </a>
              </div>
            </div>
          </div>

          <hr className={styles.divider} />

          <div className={styles.bz}>
            <div className={styles.info}>
              <div className={styles.logo}>
                <BZlogo width={isMoreThanTablet ? 84 : 72} height={isMoreThanTablet ? 30 : 25} />
                Block Zero Wallet
              </div>
              <div className={styles.platforms}>
                <div><GlobalIcon /> English</div>
                <div><MonitorIcon /> Android</div>
              </div>
            </div>

            <div className={styles.stores}>
              Download
              <a
                href="https://play.google.com/store/apps/details?id=com.blockzerowallet.app"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={get_it_google_play} width={130} alt="google play store" />
              </a>
            </div>
          </div>
        </div>
        <div className={styles.image} />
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
    </div>
  )
}
