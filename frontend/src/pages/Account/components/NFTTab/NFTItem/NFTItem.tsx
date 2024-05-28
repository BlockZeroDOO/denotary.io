import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { Button } from "components";
import { IResult } from "api";
import { clsx } from "library";
import { RootState } from "store";
import { getSocket } from "utils";
import { ReactComponent as FireIcon } from "icons/fireIcon.svg";
import { ReactComponent as FreezeIcon } from "icons/freezeIcon.svg";
import tokenIcon from "icons/tokenIcon.png";

import styles from "./NFTItem.module.sass";

interface INFTItem {
  nft: IResult
}

export const NFTItem = ({ nft }: INFTItem) => {
  const [timerBurn, setTimerBurn] = useState(0)
  const [timerFreeze, setTimerFreeze] = useState(0)
  const [isOwner, setIsOwner] = useState(false)

  const navigate = useNavigate()

  const connected = useSelector((state: RootState) => state.realtime.connected)

  const account = localStorage.getItem('account')

  const sendAction = (account: string, action: string, actionData: any) => {
    const socket = getSocket()

    const data = JSON.stringify({
      action: 'transaction',
      status: 'request',
      args: {
        account: account,
        name: action,
        data: actionData
      },
      result: {}
    })

    socket?.send(data)
  }

  useEffect(() => {
    const burnTime = (nft.last_update + nft.tlifetime) - Date.now() / 1000
    if (nft.tlifetime > 0 && burnTime > 0) {
      setTimerBurn(Math.trunc(burnTime))
    }

    const freezeTime = nft.tfreezetime - Date.now() / 1000
    if (nft.tfreezetime > 0 && freezeTime > 0) {
      setTimerFreeze(Math.trunc(freezeTime))
    }

    if (connected) {
      setIsOwner(account === nft.towner)
    }
  }, [])

  useEffect(() => {
    if (!connected) {
      setIsOwner(false)
    } else if (account === nft.towner) {
      setIsOwner(true)
    }
  }, [connected])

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
                <FreezeIcon className={styles.icon}/>
              </span>
          }

          {timerBurn > 0
            &&
              <span className={clsx(styles.iconFrame, styles.burn)}>
                <FireIcon className={styles.icon}/>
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

        <a
          className={styles.name}
          href={`/nft/${nft.tid}/`}
          onClick={(event) => {
            event.preventDefault()
            navigate(`/nft/${nft.tid}/`)
            window.scrollTo(0, 0)
          }}
        >
          {nft.tname}
        </a>

        <span className={styles.num}># {nft.tid}</span>
      </div>

      {forSale && !isOwner && connected
        &&
          <Button
              className={styles.button}
              onClick={() => sendAction(
                nft.token,
                'transfer',
                {
                  from: account,
                  to: 'gf.nft',
                  quantity: nft.price,
                  memo: nft.order_id
                }
              )}
          >
              Buy NFT ({nft.price})
          </Button>
      }

      {forSale && isOwner && connected
        &&
          <Button
              className={styles.button}
              onClick={() => sendAction(
                'gf.nft',
                'unsellnft',
                { id: nft.tid }
              )}
          >
              Take OFF
          </Button>
      }
    </div>
  )
}
