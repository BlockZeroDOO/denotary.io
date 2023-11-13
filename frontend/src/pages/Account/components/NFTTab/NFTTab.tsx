import React, { useEffect, useState } from "react";

import { NFTItem } from "./NFTItem";

import { getNFT, IResult } from "../../../../api";

import styles from "./NFTTab.module.sass";
import { Button, Card } from "../../../../components";

interface INFTTab {
  account: string
}

export const NFTTab = ({ account }: INFTTab) => {
  const [NFTs, setNFTs] = useState<IResult[]>([])

  const getNFTData = async (account: string) => {
    await getNFT('towner', account)
      .then((response) => {
        if (response.total > 0) {
          setNFTs(response.result)
        }
      })
  }

  useEffect(() => {
    getNFTData(account)
  }, [])

  return (
    <div>
      {NFTs.length > 0
        ?
        <div className={styles.NFTBox}>
          <div className={styles.heading}>
            <Button className={styles.button}>create NFT</Button>
          </div>

          {NFTs.map((nft) => <NFTItem nft={nft} key={nft.tid}/>)}
        </div>
        :
        <Card className={styles.noNFT}>
          <p className={styles.text}>You don't have any NFT yet</p>
          <p className={styles.text}>To create, click the button below</p>
          <Button
            className={styles.button}
            style={{
              marginTop: '44px',
              width: '216px'
            }}
          >
            create NFT
          </Button>
        </Card>
      }
    </div>
  )
}
