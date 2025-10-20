import React from "react";

import styles from "./Layers.module.sass";

import consensus from 'img/consensus.png'

const cardsData = [
  {
    color: '#00EFEE',
    title: 'Consensus Layer:',
    text: 'Global Force’s Consensus algorithm, provides predictable costs and fast transaction speeds.'
  },
  {
    color: '#0EA4F5',
    title: 'Execution Layer:',
    text: 'By having programmable space, close to the consensus layer, markets can deploy automated systems to improve market performance.'
  },
  {
    color: '#9BA9C6',
    title: 'Data Layer:',
    text: 'Using a dual architecture (TCP/IP and UDP), the system can process terabytes of information to provide a robust mechanisms to enable market eﬃciencies.'
  },
]

export const Layers = () => {
  return (
    <div className={styles.container}>

      <div className={styles.wrapper}>
        <div className={styles.cards}>
          {
            cardsData.map((card, idx) => {
              return (
                <div
                  className={styles.card}
                  key={idx}
                >
                  <div className={styles.circle} style={{ backgroundColor: card.color }} />
                  <div className={styles.title}>{card.title}</div>
                  <div className={styles.text}>{card.text}</div>
                </div>
              )
            })
          }
        </div>

        <div className={styles.img}>
          <img src={consensus} alt="layers" />
        </div>
      </div>
    </div>
  )
}
