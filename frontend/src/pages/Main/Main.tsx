import React from "react";

import { About, Bridges, Exchange, Nft, Wallet } from "./components";

import { makeApp } from "../../App";
import { Button, Card } from "../../components";
import { ReactComponent as StarIcon } from "../../assets/icons/starIcon.svg";
import { ReactComponent as StarIconSmall } from "../../assets/icons/starIconSmall.svg";
import { ReactComponent as CoverImg } from "../../assets/img/coverImg.svg";
import GearImg from "../../assets/img/gearImg.svg";

import styles from "./Main.module.sass";

export const MainPage = makeApp(
  () => {

    return (
      <div style={{ background: 'var(--blackColor)', width: '100%' }}>
        <div className={styles.cover}>
          <CoverImg className={styles.coverImg}/>
        </div>

        <div className={styles.content}>
          <About/>

          <div className={styles.cardContainer}>

            <Card className={styles.card} isCustom={true}>
              <div className={styles.cardContent}>
                <StarIcon className={styles.starIcon}/>
                <StarIconSmall className={styles.starIconSmall}/>
                <div className={styles.cardInfo}>
                  <h2 className={styles.cardTitle}>Investment and innovation</h2>
                  <p className={styles.cardText}>The Global Force blockchain provides investors with a vast
                    infrastructure for investing in various
                    assets
                    without trading fees, providing safe storage of savings and opportunities to earn income through
                    staking
                    and transactions on the network.</p>
                </div>
              </div>

              <Button style={{ opacity: '100%' }}>more information</Button>
            </Card>

            <Card className={styles.card} isCustom={true}>
              <div className={styles.cardContent}>
                <StarIcon className={styles.starIcon}/>
                <StarIconSmall className={styles.starIconSmall}/>
                <div className={styles.cardInfo}>
                  <h2 className={styles.cardTitle} style={{ width: '90%' }}>Developer tools and APIs</h2>
                  <p className={styles.cardText}>Developers are provided with useful resources for working with the
                    Global Force blockchain: a
                    detailed
                    description of the API and historical data, examples of smart contracts, and tools for easy
                    compilation
                    and deployment of contracts on the network.</p>
                </div>
              </div>

              <Button style={{ opacity: '100%' }}>more information</Button>
            </Card>

          </div>

          <Wallet/>
          <div className={styles.pic}>
            <img className={styles.gearImg} src={GearImg} alt="gearImg"/>
          </div>
          <Exchange/>
          <Nft/>
          <Bridges/>
        </div>
      </div>
    );
  }
);
