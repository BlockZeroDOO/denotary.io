import React from "react";

import { About, Bridges, Exchange, Wallet } from "./components";

import { Button, Card } from "components";
import { ReactComponent as StarIcon } from "icons/starIcon.svg";
import GearImg from "img/gearImg.png";

import styles from "./Main.module.sass";
import { DEVELOPER_PORTAL_URL } from "constants/urls";
import { ExecSummary } from "./components/ExecSummary";
import { Layers } from "./components/Layers";
import { RwaRevolution } from "./components/RwaRevolution";

export const MainPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.cover}>
        <div className={styles.wrapper}>
          <div className={styles.titleFirst}>
            THE BLOCKCHAIN <div style={{ fontWeight: 200 }}>&nbsp;BUILT</div>
          </div>
          <div className={styles.titleSecond}>FOR REAL-WORLD ASSETS</div>
          <div className={styles.text}>
            {`Build decentralized apps in minutes —\nfast, intuitive, and secure.`}
          </div>

          <Button
            className={styles.ctaBtn}
            onClick={() => window.open(DEVELOPER_PORTAL_URL, '_blank', 'noopener,noreferrer')}
          >
            Start Building
          </Button>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.cardContainer}>

          <Card className={styles.card} isCustom={true}>
            <div className={styles.cardContent}>
              <StarIcon className={styles.starIcon}/>
              <div className={styles.cardInfo}>
                <h2 className={styles.cardTitle}>Investment and innovation</h2>
                <p className={styles.cardText}>The Global Force blockchain provides investors with a vast
                  infrastructure for investing in various
                  assets
                  with minimal trading fees, providing safe storage of savings and opportunities to earn income through
                  staking
                  and transactions on the network.</p>
                <Button
                  className={styles.moreBtn}
                  onClick={() => window.open(DEVELOPER_PORTAL_URL, '_blank', 'noopener,noreferrer')}
                >
                  more information
                </Button>
              </div>
            </div>

          </Card>

          <Card className={styles.card} isCustom={true}>
            <div className={styles.cardContent}>
              <StarIcon className={styles.starIcon}/>
              <div className={styles.cardInfo}>
                <h2 className={styles.cardTitle} style={{ width: '90%' }}>Convenience and ease of use</h2>
                <p className={styles.cardText}>Try the simple, convenient and secure GlobalForce wallet,
                which provides the ability to store and manage various cryptocurrencies. Try out the possibilities of DEX and NFT market</p>
                <Button
                  className={styles.moreBtn}
                  onClick={() => window.open(DEVELOPER_PORTAL_URL, '_blank', 'noopener,noreferrer')}
                >
                  more information
                </Button>
              </div>
            </div>
          </Card>

        </div>

        <ExecSummary />

        <Layers />

        <RwaRevolution />

        <About/>

        <Wallet/>
        <div className={styles.pic}>
          <img className={styles.gearImg} src={GearImg} alt="gearImg"/>
        </div>
        <Exchange/>
        <Bridges/>
      </div>
    </div>
  );
}
