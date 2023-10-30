import React, { useEffect, useState } from "react";

import { NFT } from "./NFT";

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
    <div className={styles.container}>
      {NFTs.length > 0
        ? NFTs.map((nft) => <NFT nft={nft} key={nft.tid}/>)
        :
        <Card className={styles.noNFT}>
          <p className={styles.text}>You don't have any NFT yet</p>
          <p className={styles.text}>To create, click the button below</p>
          <Button className={styles.button}>create NFT</Button>
        </Card>
      }
    </div>
  )
}
