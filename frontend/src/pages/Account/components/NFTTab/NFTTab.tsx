import React, { useEffect, useState } from "react";

import { NFTItem } from "./NFTItem";

import { getNFT, IResult } from "../../../../api";

import styles from "./NFTTab.module.sass";
import { Button, Card, ModalWindow } from "../../../../components";
import { hideModal } from "../../../NFT.slice";
import { Modal } from "@mui/material";

interface INFTTab {
  account: string
}

export const NFTTab = ({ account }: INFTTab) => {
  const [NFTs, setNFTs] = useState<IResult[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [error, setError] = useState('')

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

  const openModal = () => {
    setIsModalOpen(true)
  }

  return (
    <div style={{ position: 'relative' }}>
      <Modal open={isModalOpen}>
        <ModalWindow onClose={() => setIsModalOpen(false)} title='Error'>
          <div className={styles.modalContent}>
            <div className={styles.bigText}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pretium eu
              erat vitae eleifend. Mauris sed erat nisi. In rhoncus eleifend magna, in gravida tellus ullamcorper et.
              Nullam venenatis quis orci quis vulputate. Vestibulum ac magna at sem varius condimentum sed at mi. Donec
              posuere mauris nec egestas lobortis. In hac habitasse platea dictumst.Nullam euismod elit cursus, aliquet
              nisi ut, luctus lectus. Maecenas ac lobortis tellus. Vivamus auctor lorem ut dolor mattis, in consequat
              massa ultricies. Ut sagittis ac neque in blandit. Quisque tincidunt, erat a ornare tincidunt, enim ex
              fringilla mi, vehicula congue sem metus id ligula. Interdum et malesuada fames ac ante ipsum primis in
              faucibus. Quisque placerat fringilla neque, eget efficitur leo ullamcorper eu.Mauris sed aliquam felis.
              Aenean elit dui, porttitor non semper at, auctor eget augue. Pellentesque finibus blandit lobortis. In id
              diam ut orci interdum venenatis vestibulum a tortor. Suspendisse sit amet turpis tempor, dapibus tortor
              eget, aliquet est. Fusce vulputate, eros sit amet placerat mollis, mi magna scelerisque dui, ac dictum
              mauris ex nec magna. Praesent mattis erat ac arcu vulputate, non tristique ex ultricies. Fusce id orci
              pellentesque, elementum erat at, consequat est. Sed feugiat sollicitudin ornare. Praesent ac venenatis
              lectus. Vivamus eu suscipit justo, ac cursus metus. Sed aliquet ipsum dignissim imperdiet maximus. Mauris
              nulla ligula, tincidunt sed lectus id, sodales porta est. Curabitur egestas felis ut nisl hendrerit, at
              lacinia quam commodo. Vestibulum eu imperdiet orci, sed lacinia enim.'
            </div>
          </div>
        </ModalWindow>
      </Modal>

      {NFTs.length > 0
        ?
        <div className={styles.NFTBox}>
          <div className={styles.heading}>
            <Button className={styles.button}>create NFT</Button>
          </div>

          {NFTs.map((nft) => <NFTItem nft={nft} openModal={openModal} key={nft.tid}/>)}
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
