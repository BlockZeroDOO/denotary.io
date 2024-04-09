import React, { useEffect, useState } from "react";

import { Button } from "../../../../../components";
import { IResult } from "../../../../../api";
import tokenIcon from "../../../../../assets/icons/tokenIcon.png";
import { clsx } from "../../../../../library";
import { ReactComponent as FireIcon } from "../../../../../assets/icons/fireIcon.svg";
import { ReactComponent as FreezeIcon } from "../../../../../assets/icons/freezeIcon.svg";

import styles from "./NFTItem.module.sass";

interface INFTItem {
  nft: IResult
}

export const NFTItem = ({ nft }: INFTItem) => {
  const [timerBurn, setTimerBurn] = useState(0)
  const [timerFreeze, setTimerFreeze] = useState(0)
  // const [isOwner, setIsOwner] = useState(false)

  // const { connected, authorized, sendAction } = useContext(WSContext) as any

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

    // if (authorized && connected) {
    //   setIsOwner(account === nft.towner)
    // }
  }, [])

  // useEffect(() => {
  //   if (!connected) {
  //     setIsOwner(false)
  //   } else if (authorized && (account === nft.towner)) {
  //     setIsOwner(true)
  //   }
  // }, [connected])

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

        <a className={styles.name} href={`/nft/${nft.tid}/`}>{nft.tname}</a>

        <span className={styles.num}># {nft.tid}</span>
      </div>

      {/*{forSale && !isOwner && connected && authorized*/}
      {/*  &&*/}
      {/*    <Button*/}
      {/*        className={styles.button}*/}
      {/*        onClick={() => sendAction({*/}
      {/*          account: nft.token,*/}
      {/*          action: 'transfer',*/}
      {/*          actionData: {*/}
      {/*            from: account,*/}
      {/*            to: 'gf.nft',*/}
      {/*            quantity: nft.price,*/}
      {/*            memo: nft.order_id*/}
      {/*          }*/}
      {/*        })}*/}
      {/*    >*/}
      {/*        Buy NFT ({nft.price})*/}
      {/*    </Button>*/}
      {/*}*/}

      {/*{forSale && isOwner && connected && authorized*/}
      {/*  &&*/}
      {/*    <Button*/}
      {/*        className={styles.button}*/}
      {/*        onClick={() => sendAction({*/}
      {/*          account: 'gf.nft',*/}
      {/*          action: 'unsellnft',*/}
      {/*          actionData: { id: nft.tid }*/}
      {/*        })}*/}
      {/*    >*/}
      {/*        Take OFF*/}
      {/*    </Button>*/}
      {/*}*/}
    </div>
  )
}
