import React from "react";

import { Card } from "../../../../components";
import { clsx } from "../../../../library";
import memoCardImg from '../../../../assets/img/memoCardImg.svg'

import styles from "./NFTInfo.module.sass";

export const NFTInfo = () => {
  return (
    <div className={styles.container}>
      <div className={styles.chapter}>/ NFT</div>
      <div className={styles.line}/>

      <div className={styles.grid}>
        <div className={styles.gridText}>
          <h2 className={styles.title}>Create, trade and receive NFTs (non-fungible tokens) with unique
            characteristics</h2>
          <p className={styles.text}>A unique protocol for creating various types of NFTs and a convenient marketplace
            built into the wallet with instant purchase and a high level of security.</p>
        </div>
        <div className={styles.pic}>
          <img className={styles.gridImg} src={memoCardImg} alt="memoCard"/>
        </div>

        <Card isCustom={true} className={clsx(styles.card, styles.cardStatic)}>
          <h3 className={styles.cardTitle}>Static NFTs</h3>
          <p className={styles.cardText}>Immutable NFT. Use in digital art, copyright of images, music and other
            objects</p>
        </Card>
        <Card isCustom={true} className={clsx(styles.card, styles.cardDynamic)}>
          <h3 className={styles.cardTitle}>Dynamic NFTs</h3>
          <p className={styles.cardText}>NFTs with variable parameters. Application in the game space, NFT parameters
            improve along with the development of the character or item</p>
        </Card>
        <Card isCustom={true} className={clsx(styles.card, styles.cardPerpetual)}>
          <h3 className={styles.cardTitle}>Perpetual NFTs</h3>
          <p className={styles.cardText}>Created indefinitely, applicable in digital art, property law, etc.</p>
        </Card>
        <Card isCustom={true} className={clsx(styles.card, styles.cardTemporary)}>
          <h3 className={styles.cardTitle}>Temporary NFTs</h3>
          <p className={styles.cardText}>Time-limited NFTs, applicable for validation of time-limited digital rights</p>
        </Card>
        <Card isCustom={true} className={clsx(styles.card, styles.cardMarketplace)}>
          <h3 className={styles.cardTitle}>Marketplace</h3>
          <p className={styles.cardText}>Ease of use, wallet integration, instant buy, instant listing and security</p>
        </Card>
      </div>
    </div>
  )
}
