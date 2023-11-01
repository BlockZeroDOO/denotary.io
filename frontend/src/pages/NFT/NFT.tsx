import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"

import { Actions } from "./components";

import { makeApp, WSContext } from "../../App";
import { getNFT, IResult } from "../../api";
import pencilIcon from "../../assets/icons/pencilIcon.svg";
import eyeIcon from '../../assets/icons/eyeIcon.svg'
import { Button } from "../../components";
import { clsx } from "../../library";

import styles from "./NFT.module.sass";
import { base64Andrey } from "../Account/components/NFTTab/NFT/base64";

export const NFTPage = makeApp(() => {
  const [NFT, setNFT] = useState<IResult>()
  const [isOwner, setIsOwner] = useState(false)

  const { connected, authorized } = useContext(WSContext) as any

  const { id } = useParams()
  const navigate = useNavigate()

  const account = localStorage.getItem('account')

  const getNFTData = async () => {
    if (id) {
      await getNFT('tid', id)
        .then((response) => {
          if (response.total > 0) {
            setNFT(response.result[0])
          } else {
            navigate('/404')
          }
        })
    }
  }

  useEffect(() => {
    getNFTData()
  }, [])

  useEffect(() => {
    if (authorized && connected && NFT) {
      setIsOwner(account === NFT.towner)
    }
  }, [NFT])

  useEffect(() => {
    if (!connected) {
      setIsOwner(false)
    } else if (NFT && authorized && (account === NFT.towner)) {
      setIsOwner(true)
    }
  }, [connected])

  if (NFT) {
    return (
      <div className={styles.container}>
        <div
          className={styles.nft}
          style={{ backgroundImage: `url("data:image/png;base64,${NFT.base64}` }}
          // style={{ backgroundImage: `${base64Andrey}` }}
        />

        <div className={styles.content}>
          <div className={styles.info}>
            <p className={styles.nameTitle}>Name Collections</p>

            <div className={styles.nameBox}>
              <p className={styles.name}>{NFT.tname}</p>
              <span className={styles.id}>[ #{NFT.tid} ]</span>
            </div>

            <div className={styles.ownerBox}>
              <p className={styles.ownerTitle}>owner by</p>
              <a
                className={styles.owner}
                href={`/account/${NFT.towner}/`}
              >
                {NFT.towner}
              </a>
            </div>
          </div>

          <div className={styles.additional}>
            <div className={styles.data}>
              <Button className={clsx(styles.button, styles.data)}>
                I:data
                <img src={eyeIcon} alt='eye' className={styles.eyeIcon}/>
              </Button>

              <Button className={clsx(styles.button, styles.data)}>
                M:data
                <img src={eyeIcon} alt='eye' className={styles.eyeIcon}/>
              </Button>
            </div>

            {isOwner && <Button className={clsx(styles.button, styles.burn)}>burn NFT</Button>}
          </div>

          <div className={styles.description}>
            <p className={styles.collection}>{NFT.cname}</p>

            {isOwner
              &&
                <div className={styles.edit}>
                    <img src={pencilIcon} alt='pencil' className={styles.pencil}/>
                    <span className={styles.textEdit}>edit</span>
                </div>
            }
          </div>

          <Actions nft={NFT} isOwner={isOwner}/>
        </div>
      </div>
    )
  } else {
    return <></>
  }
})
