import React from "react";
import { useSelector } from "react-redux";
import { QRCodeSVG } from "qrcode.react";

import { RootState } from "store";
import { ReactComponent as WalletConnectedImg } from "img/walletConnectedImg.svg";
import { ReactComponent as WalletDisconnectedImg } from "img/walletDisconnectedImg.svg";
import { ReactComponent as RefreshIcon } from "icons/refreshIcon.svg";

import { socket } from "./Header";

import styles from "./Header.module.sass";

export const Active = (timeoutId: any) => {
  const testnet = useSelector((state: RootState) => state.info.testnet)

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
            socket?.close(1000, "UserManualDisconnected")
          }}
          style={{ background: testnet ? 'var(--ruby)' : 'var(--blue)' }}
        >
          New Connection
        </button>
      </div>
    </div>
  )
}


interface ICanReconnect {
  timer: number,
  makeTimer: (timer: any) => any,
  timeoutId: any
}

export const CanReconnect = ({ timer, makeTimer, timeoutId }: ICanReconnect) => {
  const testnet = useSelector((state: RootState) => state.info.testnet)

  return (
    <div className={styles.modalContent}>
      <div className={styles.mainContent}>
        <WalletDisconnectedImg className={styles.img}/>

        {timer > 0 && <p className={styles.timer}>{makeTimer(timer)}</p>}

        <p className={styles.modalText}>GlobalForce wallet lost connection. Please open your app before the timer
          expires, otherwise the connection will be permanently terminated.</p>
      </div>

      <div className={styles.buttonBox}>
        <a
          className={styles.modalButton}
          href='globalforcewallet://globalforce.io/app/'
          style={{ background: testnet ? 'var(--ruby)' : 'var(--blue)' }}
        >Open App</a>

        <button
          className={styles.modalButton}
          onClick={() => {
            clearTimeout(timeoutId)
            socket?.close(1000, "UserManualDisconnected")
          }}
          style={{ background: testnet ? 'var(--ruby)' : 'var(--blue)' }}
        >
          New Connection
        </button>
      </div>
    </div>
  )
}

interface IConnect {
  appURL: string,
  timer: number,
  makeTimer: (timer: any) => any,
  connectWS: () => void
}

export const Connect = ({ appURL, makeTimer, timer, connectWS }: IConnect) => {
  const testnet = useSelector((state: RootState) => state.info.testnet)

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
        <a
          className={styles.modalButton}
          href={appURL}
          style={{ background: testnet ? 'var(--ruby)' : 'var(--blue)' }}
        >Open App</a>
      </div>
    </div>
  )
}
