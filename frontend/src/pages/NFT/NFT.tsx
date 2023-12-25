import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux";
import { Modal } from "@mui/material";

import { NFTActions } from "./components";
import { EditCollection, Idata, Mdata, SellNft, StakeNft, TransferNft } from "./modalContent";
import { hideModal, setModalType, setNft, showModal } from "./NFT.slice";

import { makeApp, WSContext } from "../../App";
import { getNFT } from "../../api";
import pencilIcon from "../../assets/icons/pencilIcon.svg";
import eyeIcon from '../../assets/icons/eyeIcon.svg'
import { Button, ModalWindow } from "../../components";
import { clsx } from "../../library";
import { RootState } from "../../store/store";

import styles from "./NFT.module.sass";
import { base64Test } from "./base64";

export const NFTPage = makeApp(() => {
  const [isOwner, setIsOwner] = useState(false)
  const [error, setError] = useState('')

  const {
    connected,
    authorized,
    lastMessage,
    sendAction
  } = useContext(WSContext) as any

  const { id } = useParams()
  const navigate = useNavigate()

  const dispatch = useDispatch()
  const NFT = useSelector((state: RootState) => state.NFT.nft)
  const isModalOpen = useSelector((state: RootState) => state.NFT.modal)
  const modalType = useSelector((state: RootState) => state.NFT.modalType)

  const account = localStorage.getItem('account')

  const getNFTData = async () => {
    if (id) {
      await getNFT('tid', id)
        .then((response) => {
          if (response.total > 0) {
            dispatch(setNft(response.result[0]))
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

  useEffect(() => {
    if (lastMessage !== null) {
      const message = JSON.parse(lastMessage.data)

      if (message.action === 'transaction' && message.result !== false) {
        setTimeout(() => navigate(0), 6000)

      } else if (message.action === 'transaction' && message.result === false) {
        dispatch(setModalType('Error'))
        setError(message.error)
        dispatch(showModal())
      }
    }
  }, [lastMessage]);

  const makeModalContent = (modalType: string) => {
    switch (modalType) {
      case 'Editing':
        return <EditCollection/>
      case 'I:data':
        if (NFT) {
          return <Idata data={NFT?.idata}/>
        } else {
          return <></>
        }
      case 'M:data':
        return <Mdata/>
      case 'Sale':
        return <SellNft/>
      case 'Stake':
        return <StakeNft/>
      case 'Transfer':
        return <TransferNft/>
      case 'Error':
        return <Idata data={error}/>
    }
  }

  // const makeAction = (account: string, action: string, actionData: any) => {
  //   if (session) {
  //     const data = {
  //       req: true,
  //       session,
  //       action: 'transaction',
  //       data: {
  //         account,
  //         name: action,
  //         data: actionData
  //       }
  //     };
  //     sendCommand(data)
  //
  //     if (action === 'burnnft') {
  //       console.log('nft with tId', NFT?.tid, 'burned')
  //       // navigate(`account/${NFT?.towner}/`)
  //     }
  //   }
  // }

  const Blocked = NFT && NFT.tfreezetime > Date.now() / 1000

  if (NFT) {
    return (
      <div className={styles.container}>
        <Modal open={isModalOpen} disableEnforceFocus>
          <ModalWindow onClose={() => dispatch(hideModal())} title={modalType}>
            {makeModalContent(modalType)}
          </ModalWindow>
        </Modal>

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
                            dispatch(setModalType('I:data'))
                            dispatch(showModal())
                          }}
                      >
                          I:data
                          <img src={eyeIcon} alt='eye' className={styles.eyeIcon}/>
                      </Button>

                      <Button
                          className={clsx(styles.button, styles.data)}
                          onClick={() => {
                            dispatch(setModalType('M:data'))
                            dispatch(showModal())
                          }}
                      >
                          M:data
                          <img src={eyeIcon} alt='eye' className={styles.eyeIcon}/>
                      </Button>
                  </div>

                {!Blocked &&
                    <Button
                        className={clsx(styles.button, styles.burn)}
                        onClick={() =>
                          sendAction({
                            account: 'gf.nft',
                            action: 'burnnft',
                            actionData: { id: NFT?.tid },
                            owner: NFT.towner
                          })
                        }
                    >
                        burn NFT
                    </Button>
                }
              </div>
          }

          <div className={styles.description}>
            <p className={styles.collection}>{NFT.cname}</p>

            {isOwner && account === NFT.cowner
              &&
                <div
                    className={styles.edit}
                    onClick={() => {
                      dispatch(setModalType('Editing'))
                      dispatch(showModal())
                    }}
                >
                    <img src={pencilIcon} alt='pencil' className={styles.pencil}/>
                    <span className={styles.textEdit}>edit</span>
                </div>
            }
          </div>

          {/*<Button onClick={() => makeNftAction('gf.nft', 'issuenft', {*/}
          {/*  id: 3,*/}
          {/*  tname: 'testdexacco2 lifetime NFT',*/}
          {/*  creatorfee: 0,*/}
          {/*  url: 'http://',*/}
          {/*  asset_id: 60,*/}
          {/*  freezetime: 1703192400,*/}
          {/*  lifetime: 34135,*/}
          {/*  immutable: '{}',*/}
          {/*  mutables: '{}',*/}
          {/*})}>create nft</Button>*/}

          {/*<Button onClick={() => makeNftAction('gf.asset', 'store', {*/}
          {/*  issuer: 'testdexacco2',*/}
          {/*  owner: 'testdexacco2',*/}
          {/*  base64: base64Test*/}
          {/*})}>create image</Button>*/}

          <NFTActions nft={NFT} isOwner={isOwner}/>
        </div>
      </div>
    )
  } else {
    return <></>
  }
})
