import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { Button } from "../../../../components";
import { IResult } from "../../../../api";
import tokenIcon from "../../../../assets/icons/tokenIcon.png";
import { ReactComponent as FireIcon } from "../../../../assets/icons/fireIcon.svg";
import { ReactComponent as FreezeIcon } from "../../../../assets/icons/freezeIcon.svg";
import { ReactComponent as LockIcon } from "../../../../assets/icons/lockIcon.svg";
import { setModalType, showModal } from "../../NFT.slice";

import styles from "./NFTActions.module.sass";

interface INFTActions {
  nft: IResult,
  isOwner: boolean,
}

export const NFTActions = ({ nft, isOwner }: INFTActions) => {
  const [timerBurn, setTimerBurn] = useState(-1)
  const [timerFreeze, setTimerFreeze] = useState(0)

  const navigate = useNavigate()

  const dispatch = useDispatch()

  // const { sendAction, connected, authorized } = useContext(WSContext) as any

  // const account = localStorage.getItem('account')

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

  useEffect(() => {
    if (timerBurn > 0) {
      const timeout = setTimeout(() => {
        setTimerBurn(timerBurn - 1)
      }, 1000)
    } else if (timerBurn === 0) {
      navigate(`/account/${nft.towner}/`)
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

  const forSale = nft.sell === 1 && nft.tstake === 0
  // const noBorder = timerFreeze > 0 || (timerFreeze <= 0 && timerBurn < 0 && nft.tstake === 0) || (nft.tstake === 1 && !connected)
  const hasTimers = !(timerFreeze <= 0 && timerBurn < 0)

  return (
    <div className={styles.container}>

      <div
        className={styles.info}
        style={{
          // borderBottom: noBorder ? 'none' : '1px solid var(--lightgrey)',
          height: (hasTimers || nft.tstake === 1) ? '38px' : '0',
          padding: (hasTimers || nft.tstake === 1) ? '10px' : '0'
        }}
      >
        {hasTimers &&
            <div
                className={styles.timerBlock}
            >
              {timerFreeze > 0
                &&
                  <div className={styles.timer}>
                      <FreezeIcon className={styles.icon} style={{ fill: 'var(--activeColor' }}/>
                      <p style={{ color: 'var(--activeColor)' }}>{makeTimer(timerFreeze)}</p>
                  </div>
              }

              {timerBurn > 0
                &&
                  <div className={styles.timer}>
                      <FireIcon className={styles.icon} style={{ fill: 'var(--red' }}/>
                      <p style={{ color: 'var(--red)' }}>{makeTimer(timerBurn)}</p>
                  </div>
              }
            </div>
        }

        {nft.tstake === 1 &&
            <div className={styles.lockIconBox}>
                <LockIcon className={styles.lockIcon}/>
            </div>
        }
      </div>

      {forSale
        &&
          <div className={styles.priceBlock}>
              <p className={styles.priceTitle}>Current price</p>

              <div className={styles.priceBox}>
                  <img src={tokenIcon} alt='token' className={styles.token}/>
                  <p className={styles.price}>{nft.price}</p>
                  <p className={styles.usdtPrice}>${nft.usdt.slice(0, -5)}</p>
              </div>
          </div>
      }

      {/*{isOwner && !forSale && nft.tstake === 0 && timerFreeze <= 0 && connected && authorized*/}
      {/*  &&*/}
      {/*    <div className={styles.actions}>*/}
      {/*        <Button*/}
      {/*            className={styles.button}*/}
      {/*            onClick={() => {*/}
      {/*              dispatch(setModalType('Stake'))*/}
      {/*              dispatch(showModal())*/}
      {/*            }}*/}
      {/*        >*/}
      {/*            stake*/}
      {/*        </Button>*/}
      {/*        <Button*/}
      {/*            className={styles.button}*/}
      {/*            onClick={() => {*/}
      {/*              dispatch(setModalType('Transfer'))*/}
      {/*              dispatch(showModal())*/}
      {/*            }}*/}
      {/*        >*/}
      {/*            transfer*/}
      {/*        </Button>*/}
      {/*        <Button*/}
      {/*            className={styles.button}*/}
      {/*            onClick={() => {*/}
      {/*              dispatch(setModalType('Sale'))*/}
      {/*              dispatch(showModal())*/}
      {/*            }}*/}
      {/*        >*/}
      {/*            sale*/}
      {/*        </Button>*/}
      {/*    </div>*/}
      {/*}*/}

      {/*{isOwner && forSale && connected && authorized*/}
      {/*  &&*/}
      {/*    <div className={styles.actions}>*/}
      {/*        <Button*/}
      {/*            className={styles.button}*/}
      {/*            onClick={() => sendAction({*/}
      {/*              account: 'gf.nft',*/}
      {/*              action: 'unsellnft',*/}
      {/*              actionData: { id: nft.tid }*/}
      {/*            })}*/}
      {/*        >*/}
      {/*            Take OFF*/}
      {/*        </Button>*/}
      {/*    </div>*/}
      {/*}*/}

      {/*{!isOwner && forSale && connected && authorized*/}
      {/*  &&*/}
      {/*    <div className={styles.actions}>*/}
      {/*        <Button*/}
      {/*            className={styles.button}*/}
      {/*            onClick={() => sendAction({*/}
      {/*              account: nft.token,*/}
      {/*              action: 'transfer',*/}
      {/*              actionData: {*/}
      {/*                from: account,*/}
      {/*                to: 'gf.nft',*/}
      {/*                quantity: nft.price,*/}
      {/*                memo: nft.order_id*/}
      {/*              }*/}
      {/*            })}*/}
      {/*        >*/}
      {/*            Buy NFT ({nft.price})*/}
      {/*        </Button>*/}
      {/*    </div>*/}
      {/*}*/}

      {/*{isOwner && nft.tstake === 1 && !(timerFreeze > 0) && connected && authorized*/}
      {/*  &&*/}
      {/*    <div className={styles.actions}>*/}
      {/*        <Button*/}
      {/*            className={styles.button}*/}
      {/*            onClick={() => sendAction({*/}
      {/*              account: 'gf.nft',*/}
      {/*              action: 'unstakenft',*/}
      {/*              actionData: { id: nft.tid }*/}
      {/*            })}*/}
      {/*        >*/}
      {/*            Unstake*/}
      {/*        </Button>*/}
      {/*    </div>*/}
      {/*}*/}
    </div>
  )
}
