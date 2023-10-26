import React, { useEffect, useState } from "react";

import { clsx } from "../../../../../library";
import { Button, Input } from "../../../../../components";
import { IResult } from "../../../../../api";
import tokenIcon from "../../../../../assets/icons/tokenIcon.png";
import pencilIcon from "../../../../../assets/icons/pencilIcon.svg";
import fireIcon from "../../../../../assets/icons/fireIcon.svg";
import freezeIcon from "../../../../../assets/icons/freezeIcon.svg";

import styles from "./NFT.module.sass";

interface INFT {
  nft: IResult
}

export const NFT = ({ nft }: INFT) => {
  const [transfer, setTransfer] = useState(false)
  const [account, setAccount] = useState('')
  const [stake, setStake] = useState(false)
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

  // new Date((1698081835 + 103800) * 1000) - new Date(1698081835 * 1000)
  // 103800000
  // (103800000 - (Date.now() - new Date(1698081835 * 1000))) / 1000

  useEffect(() => {
    if (timerBurn > 0) {
      const timeout = setTimeout(() => {
        setTimerBurn(timerBurn - 1)
      }, 1000)
    }
  }, [timerBurn])

  useEffect(() => {
    if (timerFreeze > 0) {
      const timeout = setTimeout(() => {
        setTimerFreeze(timerFreeze - 1)
      }, 1000)
    }
  }, [timerFreeze])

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

  const forSale = nft.sell === 1

  return (
    <div className={styles.container}>
      <div className={styles.heading}>
        <div className={styles.caption}>
          <span className={styles.num}># {nft.tid}</span>
          <div style={{
            display: timerBurn > 0 ? 'flex' : 'none',
            alignItems: 'flex-end',
          }}
          >
            <img src={fireIcon} alt='fire' className={styles.icon}/>
            <span className={clsx(styles.num, styles.burn)}>{makeTimer(timerBurn)}</span>
          </div>
        </div>

        <div className={styles.title}>
          <div className={styles.nameNFT}>{nft.tname}</div>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.description}>
          <p className={styles.collection}>{nft.cname}</p>
          <div className={styles.edit}>
            <img src={pencilIcon} alt='pencil' className={styles.pencil}/>
            <span className={styles.textEdit}>edit</span>
          </div>
        </div>

        <div
          className={styles.nft}
          style={{ backgroundImage: `url("data:image/png;base64,${nft.base64}` }}
        >
          {nft.tcreatorfee > 0 && <div className={styles.commission}>{nft.tcreatorfee}%</div>}

          {forSale
            &&
              <div className={styles.price}>
                  <img src={tokenIcon} alt='token' className={styles.token}/>
                  <span>{nft.price}</span>
              </div>
          }
        </div>
      </div>

      <div className={styles.owner}>
        <div className={styles.name}>
          <span className={styles.account}>owner</span>
          <a
            href={`/account/${nft.towner}/`}
            className={styles.link}
          >
            {nft.towner}
          </a>
        </div>

        <div className={styles.data}>
          <div className={styles.avatar}/>
          <div className={styles.avatar}/>
        </div>
      </div>


      {forSale && nft.tstake === 0
        &&
          <Button className={styles.button}>Buy NFT (ETH 0,025)</Button>
      }

      {!forSale && !transfer && !stake && nft.tstake === 0
        &&
          <div className={styles.actions}>
              <Button
                  className={clsx(styles.button, styles.action)}
                  onClick={() => setStake(true)}
              >
                  Stake
              </Button>
              <Button
                  className={clsx(styles.button, styles.action)}
                  onClick={() => setTransfer(true)}
              >
                  Transfer
              </Button>
              <Button className={clsx(styles.button, styles.action)}>Sale</Button>
              <Button className={clsx(styles.button, styles.action, styles.burn)}>Burn</Button>
          </div>
      }

      {transfer &&
          <div className={styles.makeAction}>
              <Input
                  value={account}
                  onChange={(e) => setAccount(e.target.value)}
                  placeholder='Name account'
                  className={styles.input}
              />
              <Button className={styles.button}>Transfer</Button>
              <Button className={clsx(styles.button, styles.burn)}>Burn</Button>
          </div>
      }

      {nft.tstake === 1 && nft.tfreezetime > 0 &&
          <div>выпущен с блокировкой {makeTimer(timerFreeze)}</div>
      }
    </div>
  )
}
