import React from "react";
import { useKeenSlider } from "keen-slider/react";

import { clsx } from "../../../../../library/clsx";
import { Card } from "../../../../../components";

import styles from "./Slider.module.sass";
import ScrollContainer from "react-indiana-drag-scroll";

export const Slider = () => {
  const [sliderRef] = useKeenSlider({
    loop: false,
    mode: "free",
    slides: {
      perView: 5,
      spacing: 10
    },
  });

  return (
    <div style={{ overflowX: 'hidden' }}>
      <div className={styles.slider}>
        <ScrollContainer className={styles.scrollContainer}>
          {/*<div ref={sliderRef} className="keen-slider" style={{ display: 'flex', width: '100vw' }}>*/}
          <div className={clsx(styles.cardBorderWrap, 'keen-slider__slide')}><Card className={styles.card}
                                                                                   isCustom={true}>
            <div className={styles.cardText}>
              <h3>security</h3>
              <p>We provide the highest level of blockchain security. The keys are stored locally by the user and
                encrypted
                with a password. We have developed a decentralized bridge system that provides a high level of
                security.</p>
            </div>
            <div className={styles.grid}>
              <span className={styles.circle}/>
              <span className={styles.circle}/>
              <span className={styles.circle}/>
              <span className={styles.circle}/>
              <span className={clsx(styles.circle, styles.active)}/>
              <span className={styles.circle}/>
              <span className={styles.circle}/>
              <span className={styles.circle}/>
              <span className={styles.circle}/>
            </div>
          </Card></div>
          <div className={clsx(styles.cardBorderWrap, 'keen-slider__slide')}><Card className={styles.card}
                                                                                   isCustom={true}>
            <div className={styles.cardText}>
              <h3>transactions</h3>
              <p>Carry out fast and reliable transactions on the blockchain, ensuring transparency and immutability of
                records.</p>
            </div>
            <div className={styles.grid}>
              <span className={clsx(styles.circle, styles.active)}/>
              <span className={styles.circle}/>
              <span className={styles.circle}/>
              <span className={styles.circle}/>
              <span className={clsx(styles.circle, styles.active)}/>
              <span className={styles.circle}/>
              <span className={styles.circle}/>
              <span className={styles.circle}/>
              <span className={styles.circle}/>
            </div>
          </Card></div>
          <div className={clsx(styles.cardBorderWrap, 'keen-slider__slide')}><Card className={styles.card}
                                                                                   isCustom={true}>
            <div className={styles.cardText}>
              <h3>fiat account</h3>
              <p>Open a fiat account for your account, which will allow you to conveniently exchange cryptocurrency
                for
                traditional currencies and vice versa.</p>
            </div>
            <div className={styles.grid}>
              <span className={clsx(styles.circle, styles.active)}/>
              <span className={styles.circle}/>
              <span className={styles.circle}/>
              <span className={styles.circle}/>
              <span className={clsx(styles.circle, styles.active)}/>
              <span className={styles.circle}/>
              <span className={styles.circle}/>
              <span className={styles.circle}/>
              <span className={clsx(styles.circle, styles.active)}/>
            </div>
          </Card></div>
          <div className={clsx(styles.cardBorderWrap, 'keen-slider__slide')}><Card className={styles.card}
                                                                                   isCustom={true}>
            <div className={styles.cardText}>
              <h3>bridges</h3>
              <p>Use decentralized bridges to connect to other blockchains, allowing you to exchange assets and
                transfer
                them between different networks.</p>
            </div>
            <div className={styles.grid}>
              <span className={clsx(styles.circle, styles.active)}/>
              <span className={styles.circle}/>
              <span className={clsx(styles.circle, styles.active)}/>
              <span className={styles.circle}/>
              <span className={styles.circle}/>
              <span className={styles.circle}/>
              <span className={clsx(styles.circle, styles.active)}/>
              <span className={styles.circle}/>
              <span className={clsx(styles.circle, styles.active)}/>
            </div>
          </Card></div>
          <div className={clsx(styles.cardBorderWrap, 'keen-slider__slide')}><Card className={styles.card}
                                                                                   isCustom={true}>
            <div className={styles.cardText}>
              <h3>exchange</h3>
              <p>Exchange your assets on a decentralized exchange securely and quickly, the user interface of the
                exchange
                is integrated into the wallet.</p>
            </div>
            <div className={styles.grid}>
              <span className={clsx(styles.circle, styles.active)}/>
              <span className={styles.circle}/>
              <span className={clsx(styles.circle, styles.active)}/>
              <span className={styles.circle}/>
              <span className={clsx(styles.circle, styles.active)}/>
              <span className={styles.circle}/>
              <span className={clsx(styles.circle, styles.active)}/>
              <span className={styles.circle}/>
              <span className={clsx(styles.circle, styles.active)}/>
            </div>
          </Card></div>

          <div className={clsx(styles.cardBorderWrap, 'keen-slider__slide')} style={{
            opacity: '0',
            userSelect: 'none',
            pointerEvents: 'none'
          }}/>
          {/*</div>*/}

        </ScrollContainer>
      </div>
    </div>
  )
}
