import React, { useState } from "react";

import { clsx } from "../../../../../library";
import { Button, Input } from "../../../../../components";
import { IResult } from "../../../../../api";
import tokenIcon from "../../../../../assets/icons/tokenIcon.png";
import pencilIcon from "../../../../../assets/icons/pencilIcon.svg";

import styles from "./NFT.module.sass";

interface INFT {
  nft: IResult
}

export const NFT = ({ nft }: INFT) => {
  const [transfer, setTransfer] = useState(false)
  const [stake, setStake] = useState(false)

  const forSale = nft.sell === 1

  return (
    <div className={styles.container}>
      <div className={styles.heading}>
        <div className={styles.caption}>
          <span className={styles.num}># {nft.tid}</span>
          <span className={clsx(styles.num, styles.timer)}>00:21:46</span>
        </div>

        <div className={styles.title}>
          <div className={styles.nameNFT}>{nft.tname}</div>

          <div className={styles.edit}>
            <img src={pencilIcon} alt='pencil' className={styles.pencil}/>
            <span className={styles.textEdit}>edit</span>
          </div>
        </div>
      </div>

      <div className={styles.content}>
        <p className={styles.collection}>{nft.cname}</p>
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
                  value=''
                  onChange={() => console.log('transfer')}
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
