import React from "react";
import ScrollContainer from "react-indiana-drag-scroll";

import { Card } from "../../../../../components";
import { ReactComponent as CardIcon01 } from "../../../../../assets/icons/cardIcon01.svg";
import { ReactComponent as CardIcon02 } from "../../../../../assets/icons/cardIcon02.svg";
import { ReactComponent as CardIcon03 } from "../../../../../assets/icons/cardIcon03.svg";
import { ReactComponent as CardIcon04 } from "../../../../../assets/icons/cardIcon04.svg";

import styles from "./Slider.module.sass";

export const Slider = () => {
  return (
    <div style={{ overflowX: 'hidden' }}>
      <div className={styles.slider}>
        <ScrollContainer className={styles.scrollContainer}>

          <div className={styles.cardBorderWrap}>
            <Card isCustom={true} className={styles.card}>
              <div className={styles.textBlock}>
                <h3 className={styles.cardTitle}>Unified standard for internetwork operations</h3>
                <p className={styles.cardText}>Provides a unified and standardized approach to performing transactions
                  between different blockchains, simplifying interaction and integration</p>
              </div>
              <div className={styles.picBox}>
                <div className={styles.num}>01</div>
                <CardIcon01/>
              </div>
            </Card>
          </div>

          <div className={styles.cardBorderWrap}>
            <Card isCustom={true} className={styles.card}>
              <div className={styles.textBlock}>
                <h3 className={styles.cardTitle}>Reliability</h3>
                <p className={styles.cardText}>Bridges provide a reliable and secure transfer of transactions between
                  blockchains, ensuring the integrity and confidentiality of information.</p>
              </div>
              <div className={styles.picBox}>
                <div className={styles.num}>02</div>
                <CardIcon02/>
              </div>
            </Card>
          </div>

          <div className={styles.cardBorderWrap}>
            <Card isCustom={true} className={styles.card}>
              <div className={styles.textBlock}>
                <h3 className={styles.cardTitle}>High speed of operations</h3>
                <p className={styles.cardText}>Cross-chain bridges provide fast processing and transfer of transactions
                  between blockchains, which allows for efficiency and scalability</p>
              </div>
              <div className={styles.picBox}>
                <div className={styles.num}>03</div>
                <CardIcon03/>
              </div>
            </Card>
          </div>

          <div className={styles.cardBorderWrap}>
            <Card isCustom={true} className={styles.card}>
              <div className={styles.textBlock}>
                <h3 className={styles.cardTitle}>Security</h3>
                <p className={styles.cardText}>Cross-chain bridges have a high level of protection and ensure the
                  security
                  of transactions and the transfer of assets between different blockchains</p>
              </div>
              <div className={styles.picBox}>
                <div className={styles.num}>04</div>
                <CardIcon04/>
              </div>
            </Card>
          </div>

          <div className={styles.cardBorderWrap} style={{
            opacity: '0',
            userSelect: 'none',
            pointerEvents: 'none',
            width: '50px'
          }}/>

        </ScrollContainer>
      </div>
    </div>
  )
}
