import React, { useEffect, useState } from "react";

import tokenIcon from "../../../../assets/icons/tokenIcon.png";
import { Button } from "../../../../components";
import { IResult } from "../../../../api";

import styles from "./Actions.module.sass";

interface IActions {
  nft: IResult,
  isOwner: boolean
}

export const Actions = ({ nft, isOwner }: IActions) => {
  const [timerBurn, setTimerBurn] = useState(0)
  const [timerFreeze, setTimerFreeze] = useState(0)

  useEffect(() => {
    const burnTime = (nft.last_update + nft.tlifetime) - Date.now() / 1000
    if (nft.tlifetime > 0 && burnTime > 0) {
      setTimerBurn(Math.trunc(burnTime))
    }

    const freezeTime = nft.tfreezetime - Date.now() / 1000
    if (nft.tfreezetime > 0 && freezeTime > 0) {
      setTimerFreeze(Math.trunc(freezeTime))
    }
  }, [])

  const forSale = nft.sell === 1 && nft.tstake === 0

  return (
    <div className={styles.container}>
      <div
        className={styles.timerBlock}
        style={{ borderBottom: !isOwner && !forSale ? 'none' : '1px solid var(--lightgrey)' }}
      >
        <p>timer freeze</p>
        <p>timer burn</p>
      </div>

      {forSale
        &&
          <div className={styles.priceBlock}>
              <p className={styles.priceTitle}>Current price</p>

              <div className={styles.priceBox}>
                  <img src={tokenIcon} alt='token' className={styles.token}/>
                  <p className={styles.price}>{nft.price}</p>
              </div>
          </div>
      }

      {isOwner && !forSale
        &&
          <div className={styles.actions}>
              <Button className={styles.button}>stake</Button>
              <Button className={styles.button}>transfer</Button>
              <Button className={styles.button}>sale</Button>
          </div>
      }
      {isOwner && forSale
        &&
          <div className={styles.actions}>
              <Button className={styles.button}>Take OFF</Button>
          </div>
      }
      {!isOwner && forSale
        &&
          <div className={styles.actions}>
              <Button className={styles.button}>Buy NFT ({nft.price})</Button>
          </div>
      }
    </div>
  )
}
