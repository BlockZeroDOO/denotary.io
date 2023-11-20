import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux";

import { NFTActions } from "./components";
import { EditCollection, Idata, Mdata } from "./modalContent";

import { makeApp, WSContext } from "../../App";
import { getNFT, IResult } from "../../api";
import pencilIcon from "../../assets/icons/pencilIcon.svg";
import eyeIcon from '../../assets/icons/eyeIcon.svg'
import { Button, Modal } from "../../components";
import { clsx } from "../../library";
import { RootState } from "../../store/store";

import styles from "./NFT.module.sass";

export const NFTPage = makeApp(() => {
  const [NFT, setNFT] = useState<IResult>()
  const [isOwner, setIsOwner] = useState(false)
  const [openModal, setOpenModal] = useState(false)
  const [action, setAction] = useState<'Editing' | 'I:data' | 'M:data' | 'Transfer'>('Editing')

  const { connected, authorized } = useContext(WSContext) as any

  const { id } = useParams()
  const navigate = useNavigate()
  const collection = useSelector((state: RootState) => state.modalContent.collection)
  const dispatch = useDispatch()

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

  const makeModalContent = (action: string) => {
    switch (action) {
      case 'Editing':
        return <EditCollection onClose={onClose}/>
      case 'I:data':
        if (NFT) {
          return <Idata data={NFT.idata}/>
        } else {
          return <></>
        }
      case 'M:data':
        if (NFT) {
          return <Mdata data={NFT.mdata}/>
        } else {
          return <></>
        }
    }
  }

  const onClose = () => {
    setOpenModal(false)
    // dispatch(setCollection(''))
  }

  if (NFT) {
    return (
      <div className={styles.container}>
        <div
          className={styles.modalBackground}
          style={{ display: openModal ? 'block' : 'none' }}
        >
          <div className={styles.modalActive}>
            <Modal
              isOpen={openModal}
              title={action}
              onClose={onClose}
            >
              {makeModalContent(action)}
            </Modal>
          </div>
        </div>

        <div
          className={styles.nft}
          style={{ backgroundImage: `url("data:image/png;base64,${NFT.base64}` }}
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

          {isOwner &&
              <div className={styles.additional}>
                  <div className={styles.data}>
                      <Button
                          className={clsx(styles.button, styles.data)}
                          onClick={() => {
                            setAction('I:data')
                            setOpenModal(true)
                          }}
                      >
                          I:data
                          <img src={eyeIcon} alt='eye' className={styles.eyeIcon}/>
                      </Button>

                      <Button
                          className={clsx(styles.button, styles.data)}
                          onClick={() => {
                            setAction('M:data')
                            setOpenModal(true)
                          }}
                      >
                          M:data
                          <img src={eyeIcon} alt='eye' className={styles.eyeIcon}/>
                      </Button>
                  </div>

                  <Button className={clsx(styles.button, styles.burn)}>burn NFT</Button>
              </div>
          }

          <div className={styles.description}>
            {/*<p className={styles.collection}>{NFT.cname}</p>*/}
            <p className={styles.collection}>{collection}</p>

            {isOwner
              &&
                <div
                    className={styles.edit}
                    onClick={() => {
                      setAction('Editing')
                      setOpenModal(true)
                    }}
                >
                    <img src={pencilIcon} alt='pencil' className={styles.pencil}/>
                    <span className={styles.textEdit}>edit</span>
                </div>
            }
          </div>

          <NFTActions nft={NFT} isOwner={isOwner}/>
        </div>
      </div>
    )
  } else {
    return <></>
  }
})
