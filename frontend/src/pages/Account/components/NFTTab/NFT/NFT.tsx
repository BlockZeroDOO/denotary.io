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

interface ITimer {
  type: 'burn' | 'freeze' | '',
  timestamp: number
}

export const NFT = ({ nft }: INFT) => {
  const [transfer, setTransfer] = useState(false)
  const [account, setAccount] = useState('')
  const [stake, setStake] = useState(false)
  const [timer, setTimer] = useState<ITimer>({ type: 'burn', timestamp: 90600 })

  // if (nft.tlifetime > 0) {
  //   setTimer({ type: 'burn', timestamp: nft.tlifetime })
  // } else if (nft.tfreezetime > 0) {
  //   setTimer({ type: 'freeze', timestamp: nft.tfreezetime })
  // }

  useEffect(() => {
    if (timer.timestamp > 0) {
      const timeout = setTimeout(() => {
        setTimer({ ...timer, timestamp: timer.timestamp - 1 })
      }, 1000)
    } else {
      if (timer.type === 'burn' || timer.type === 'freeze') {
        console.log('timer is out ', timer.type)
      } else {
        console.log('no timer')
      }
    }
  }, [timer])

  const makeTimer = () => {
    let timestamp = timer?.timestamp

    let days: number | string = Math.floor(timestamp / 86400)
    timestamp -= days * 86400
    let hours: number | string = Math.floor(timestamp / 3600) % 24
    timestamp -= hours * 3600;
    let minutes: number | string = Math.floor(timestamp / 60) % 60
    timestamp -= minutes * 60
    let seconds: number | string = timestamp % 60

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
            display: timer.timestamp > 0 ? 'flex' : 'none',
            alignItems: 'center',
          }}
          >
            {timer.type === 'burn' && <img src={fireIcon} alt='fire' className={styles.icon}/>}
            {timer.type === 'freeze' && <img src={freezeIcon} alt='freeze' className={styles.icon}/>}
            <span className={clsx(styles.num, styles[timer?.type])}>{timer?.timestamp > 0 && makeTimer()}</span>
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


      {forSale && <Button className={styles.button}>Buy NFT (ETH 0,025)</Button>}

      {!forSale && !transfer && !stake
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
    </div>
  )
}
