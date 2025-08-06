import React from "react";
import ScrollContainer from "react-indiana-drag-scroll";
import { ReactComponent as SliderIcon0 } from "icons/sliderIcon0.svg"
import { ReactComponent as SliderIcon1 } from "icons/sliderIcon1.svg"
import { ReactComponent as SliderIcon2 } from "icons/sliderIcon2.svg"
import { ReactComponent as SliderIcon3 } from "icons/sliderIcon3.svg"
import { ReactComponent as SliderIcon4 } from "icons/sliderIcon4.svg"

import { Card } from "components";

import styles from "./Slider.module.sass";

export const Slider = () => {

  return (
    <div style={{ overflowX: 'hidden' }}>
      <div className={styles.slider}>
        <ScrollContainer className={styles.scrollContainer}>
          <div className={styles.cardBorderWrap}><Card className={styles.card}
                                                       isCustom={true}>
            <div className={styles.img}>
              <SliderIcon0 width={74} height={74} />
            </div>
            <div className={styles.cardText}>
              <h3 className={styles.title}>security</h3>
              <p className={styles.text}>We provide the highest level of blockchain security. The keys are stored
                locally by the user and
                encrypted
                with a password. We have developed a decentralized bridge system that provides a high level of
                security.</p>
            </div>
          </Card></div>
          <div className={styles.cardBorderWrap}><Card className={styles.card}
                                                       isCustom={true}>
            <div className={styles.img}>
              <SliderIcon1 width={74} height={74} />
            </div>
            <div className={styles.cardText}>
              <h3 className={styles.title}>transactions</h3>
              <p className={styles.text}>Carry out fast and reliable transactions on the blockchain, ensuring
                transparency and immutability of
                records.</p>
            </div>
          </Card></div>
          <div className={styles.cardBorderWrap}><Card className={styles.card}
                                                       isCustom={true}>
            <div className={styles.img}>
              <SliderIcon2 width={74} height={74} />
            </div>
            <div className={styles.cardText}>
              <h3 className={styles.title}>fiat account</h3>
              <p className={styles.text}>Open a fiat account for your account, which will allow you to conveniently
                exchange cryptocurrency
                for
                traditional currencies and vice versa.</p>
            </div>
          </Card></div>
          <div className={styles.cardBorderWrap}><Card className={styles.card}
                                                       isCustom={true}>
            <div className={styles.img}>
              <SliderIcon3 width={74} height={74} />
            </div>
            <div className={styles.cardText}>
              <h3 className={styles.title}>bridges</h3>
              <p className={styles.text}>Use decentralized bridges to connect to other blockchains, allowing you to
                exchange assets and
                transfer
                them between different networks.</p>
            </div>
          </Card></div>
          <div className={styles.cardBorderWrap}><Card className={styles.card}
                                                       isCustom={true}>
            <div className={styles.img}>
              <SliderIcon4 width={74} height={74} />
            </div>
            <div className={styles.cardText}>
              <h3 className={styles.title}>exchange</h3>
              <p className={styles.text}>Exchange your assets on a decentralized exchange securely and quickly, the user
                interface of the
                exchange
                is integrated into the wallet.</p>
            </div>
          </Card></div>

          <div className={styles.cardBorderWrap} style={{
            opacity: '0',
            userSelect: 'none',
            pointerEvents: 'none'
          }}/>
        </ScrollContainer>
      </div>
    </div>
  )
}
