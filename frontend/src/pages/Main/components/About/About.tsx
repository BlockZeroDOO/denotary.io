import React from "react";

import { Button, Card } from "../../../../components";
import { ReactComponent as StarIcon } from "../../../../assets/icons/starIcon.svg";

import styles from "./About.module.sass";

export const About = () => {
  return (
    <div className={styles.container}>

      <div style={{ display: 'flex' }}>

        <div className={styles.chapter}>/ about blockchain</div>

        <div className={styles.info}>
          <h2>Global Force - Blockchain infrastructure for decentralized applications</h2>
          <p>The Global Force blockchain has a high speed of operations that allows you to
            implement complex and resource-demanding applications with minimal delays. At the same time, blockchain
            provides unique opportunities in the field of digital ownership, monetization and application
            transparency.</p>
        </div>

      </div>
      <div className={styles.table}>
        <div className={styles.row}>
          <div>
            <div>01</div>
            high speed
          </div>
          <div>developed infrastructure
            <div>04</div>
          </div>
        </div>
        <div className={styles.line}/>
        <div className={styles.row}>
          <div>
            <div>02</div>
            safety
          </div>
          <div>low fees
            <div>05</div>
          </div>
        </div>
        <div className={styles.line}/>
        <div className={styles.row}>
          <div>
            <div>03</div>
            opportunities for investors
          </div>
          <div>developer opportunities
            <div>06</div>
          </div>
        </div>
        <div className={styles.line}/>
      </div>

      <div className={styles.cardContainer}>

        <Card className={styles.card} isCustom={true}>
          <div>
            <StarIcon style={{ marginTop: '5px' }}/>
            <div>
              <h2>Investment and innovation</h2>
              <p>The Global Force blockchain provides investors with a vast infrastructure for investing in various
                assets
                without trading fees, providing safe storage of savings and opportunities to earn income through staking
                and transactions on the network.</p>
            </div>
          </div>

          <Button>more information</Button>
        </Card>

        <Card className={styles.card} isCustom={true}>
          <div>
            <StarIcon style={{ marginTop: '5px' }}/>
            <div>
              <h2 style={{ width: '90%' }}>Developer tools and APIs</h2>
              <p>Developers are provided with useful resources for working with the Global Force blockchain: a detailed
                description of the API and historical data, examples of smart contracts, and tools for easy compilation
                and deployment of contracts on the network.</p>
            </div>
          </div>

          <Button>more information</Button>
        </Card>

      </div>
    </div>
  )
}
