import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Modal } from "@mui/material";

import { getNFT, IResult } from "../../../../api";
import { Button, Card, ModalWindow } from "../../../../components";
import { WSContext } from "../../../../App";
import { RootState } from "../../../../store/store";

import { NFTItem } from "./NFTItem";

import styles from "./NFTTab.module.sass";

export const NFTTab = () => {
  const [NFTs, setNFTs] = useState<IResult[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [error, setError] = useState('')

  const { lastMessage } = useContext(WSContext) as any

  const navigate = useNavigate()

  const account = useSelector((state: RootState) => state.account.account)

  const getNFTData = async (account: string) => {
    await getNFT('towner', account)
      .then((response) => {
        if (response.total > 0) {
          setNFTs(response.result)
        }
      })
  }

  useEffect(() => {
    if (account) {
      getNFTData(account.account.account_name)
    }
  }, [])

  useEffect(() => {
    if (lastMessage !== null) {
      const message = JSON.parse(lastMessage.data)

      if (message.action === 'transaction' && message.result !== false) {
        setTimeout(() => navigate(0), 6000)

      } else if (message.action === 'transaction' && message.result === false) {
        setError(message.error)
        setIsModalOpen(true)
      }
    }
  }, [lastMessage]);

  return (
    <div style={{ position: 'relative' }}>
      <Modal open={isModalOpen}>
        <ModalWindow onClose={() => setIsModalOpen(false)} title='Error'>
          <div className={styles.modalContent}>
            <div className={styles.bigText}>{error}</div>
          </div>
        </ModalWindow>
      </Modal>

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
