import React, { useContext, useEffect, useState } from "react";

import { Button } from "../../../../../components";
import { IResult } from "../../../../../api";
import tokenIcon from "../../../../../assets/icons/tokenIcon.png";
import freezeIcon from "../../../../../assets/icons/freezeIcon.svg";
import fireIcon from "../../../../../assets/icons/fireIcon.svg";
import { clsx } from "../../../../../library";
import { WSContext } from "../../../../../App";

import styles from "./NFT.module.sass";

interface INFT {
  nft: IResult
}

export const NFT = ({ nft }: INFT) => {
  const [timerBurn, setTimerBurn] = useState(0)
  const [timerFreeze, setTimerFreeze] = useState(0)
  const [isOwner, setIsOwner] = useState(false)

  const { connected, authorized } = useContext(WSContext) as any

  const account = localStorage.getItem('account')

  useEffect(() => {
    const burnTime = (nft.last_update + nft.tlifetime) - Date.now() / 1000
    if (nft.tlifetime > 0 && burnTime > 0) {
      setTimerBurn(Math.trunc(burnTime))
    }

    const freezeTime = nft.tfreezetime - Date.now() / 1000
    if (nft.tfreezetime > 0 && freezeTime > 0) {
      setTimerFreeze(Math.trunc(freezeTime))
    }

    if (authorized && connected) {
      setIsOwner(account === nft.towner)
    }
  }, [])

  useEffect(() => {
    if (!connected) {
      setIsOwner(false)
    } else if (authorized && (account === nft.towner)) {
      setIsOwner(true)
    }
  }, [connected])


  // new Date((1698081835 + 103800) * 1000) - new Date(1698081835 * 1000)
  // 103800000
  // (103800000 - (Date.now() - new Date(1698081835 * 1000))) / 1000

  // useEffect(() => {
  //   if (timerBurn > 0) {
  //     const timeout = setTimeout(() => {
  //       setTimerBurn(timerBurn - 1)
  //     }, 1000)
  //   }
  // }, [timerBurn])
  //
  // useEffect(() => {
  //   if (timerFreeze > 0) {
  //     const timeout = setTimeout(() => {
  //       setTimerFreeze(timerFreeze - 1)
  //     }, 1000)
  //   }
  // }, [timerFreeze])

  const makeTimer = (timer: number) => {
    let timestamp = timer

    const days = Math.floor(timestamp / 86400)
    timestamp -= days * 86400
    const hours = Math.floor(timestamp / 3600) % 24
    timestamp -= hours * 3600;
    const minutes = Math.floor(timestamp / 60) % 60
    timestamp -= minutes * 60
    const seconds = timestamp % 60

    let final = ''
    if (days > 0) {
      final += `${days}d `
    }
    final += `${("0" + hours).slice(-2)}:${("0" + minutes).slice(-2)}:${("0" + seconds).slice(-2)}`
    return final
  }

  const forSale = nft.sell === 1 && nft.tstake === 0

  return (
    <div className={styles.container}>

      <div
        className={styles.nft}
        style={{ backgroundImage: `url("data:image/png;base64,${nft.base64}` }}
      >
        {nft.tcreatorfee > 0 &&
            <span className={styles.commission}>{nft.tcreatorfee}%</span>
        }

        <div className={styles.iconsBox}>
          {timerFreeze > 0
            &&
              <span className={clsx(styles.iconFrame, styles.freeze)}>
                <img src={freezeIcon} alt='freeze' className={styles.icon}/>
              </span>
          }

          {timerBurn > 0
            &&
              <span className={clsx(styles.iconFrame, styles.burn)}>
                <img src={fireIcon} alt='fire' className={styles.icon}/>
              </span>
          }
        </div>
      </div>

      <div className={styles.info}>
        {forSale &&
            <div className={styles.priceBox}>
                <img src={tokenIcon} alt='token' className={styles.token}/>
                <p className={styles.price}>{nft.price}</p>
            </div>
        }

        <a className={styles.name} href={`/nft/${nft.tid}/`}>{nft.tname}</a>

        <span className={styles.num}># {nft.tid}</span>
      </div>

      {forSale && !isOwner && <Button className={styles.button}>Buy NFT ({nft.price})</Button>}
      {forSale && isOwner && <Button className={styles.button}>Take OFF</Button>}
    </div>
  )
}
