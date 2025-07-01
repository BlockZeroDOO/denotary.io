import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux";
import { Modal } from "@mui/material";

import { getNFT } from "api";
import { Button, ModalWindow } from "components";
import { clsx } from "library";
import { RootState } from "store";
import { getSocket } from "utils";
import pencilIcon from "icons/pencilIcon.svg";
import { ReactComponent as FireIcon } from "icons/fireIcon.svg";
import eyeIcon from 'icons/eyeIcon.svg'

import { NFTActions } from "./components";
import { EditCollection, Idata, Mdata, SellNft, StakeNft, TransferNft } from "./modalContent";
import { hideModal, setModalType, setNft, showModal } from "./NFT.slice";

import styles from "./NFT.module.sass";
import { useScreenSize } from "hooks/useScreenSize";
import { toast } from "react-toastify";

export const NFTPage = () => {
  const [isOwner, setIsOwner] = useState(false)
  const [error, setError] = useState('')

  const { id } = useParams()
  const navigate = useNavigate()

  const isMoreThanTablet = useScreenSize(767)

  const dispatch = useDispatch()
  const NFT = useSelector((state: RootState) => state.NFT.nft)
  const modalOpen = useSelector((state: RootState) => state.NFT.modal)
  const modalType = useSelector((state: RootState) => state.NFT.modalType)
  const connected = useSelector((state: RootState) => state.realtime.connected)
  const transactionResponse = useSelector((state: RootState) => state.realtime.transactionResponse)

  const account = localStorage.getItem('account')

  const notify = () => toast.info("Check your phone", { position: 'top-center' });

  const getNFTData = async () => {
    if (id) {
      await getNFT('tid', id)
        .then((response) => {
          if (response.total > 0) {
            dispatch(setNft(response.result[0]))
          } else {
            navigate('404')
          }
        })
    }
  }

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

    notify()
  }

  useEffect(() => {
    getNFTData()
  }, [])

  useEffect(() => {
    if (connected && NFT) {
      setIsOwner(account === NFT.towner)
    }
  }, [NFT])

  useEffect(() => {
    if (!connected) {
      setIsOwner(false)
    } else if (NFT && (account === NFT.towner)) {
      setIsOwner(true)
    }
  }, [connected])

  useEffect(() => {
    if (transactionResponse) {
      if (transactionResponse.status === 'success') {
        if (transactionResponse.args.name === 'burnnft') {
          navigate(`account/${NFT?.towner}`)
          window.scrollTo(0, 0)
        } else {
          setTimeout(() => location.reload(), 5000)
        }
      } else if (transactionResponse.status === 'errorChain') {
        dispatch(setModalType('Error'))
        setError(transactionResponse.result.error)
        dispatch(showModal())
      }
    }
  }, [transactionResponse]);

  const makeModalContent = (modalType: string) => {
    switch (modalType) {
      case 'Editing':
        return <EditCollection sendAction={sendAction}/>
      case 'I:data':
        if (NFT) {
          return <Idata data={NFT?.idata}/>
        } else {
          return <></>
        }
      case 'M:data':
        return <Mdata sendAction={sendAction}/>
      case 'Sale':
        return <SellNft sendAction={sendAction}/>
      case 'Stake':
        return <StakeNft sendAction={sendAction}/>
      case 'Transfer':
        return <TransferNft sendAction={sendAction}/>
      case 'Error':
        return <Idata data={error}/>
    }
  }

  const Blocked = NFT && NFT.tfreezetime > Date.now() / 1000
  const hasTimers = NFT && (NFT.tfreezetime > 0 || NFT.tlifetime > 0)
  const forSale = NFT && NFT.sell === 1 && NFT.tstake === 0

  if (NFT) {
    return (
      <div className={styles.container}>
        <Modal open={modalOpen} disableEnforceFocus>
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
              {
                isOwner && !Blocked && isMoreThanTablet &&
                  <Button
                      className={clsx(styles.button, styles.burn)}
                      onClick={() =>
                        sendAction(
                          'gf.nft',
                          'burnnft',
                          { id: NFT?.tid },
                        )
                      }
                  >
                    <FireIcon className={styles.icon} /> Burn
                  </Button>
              }
            </div>

            <div className={styles.ownerBox}>
              <p className={styles.ownerTitle}>owner by</p>
              <a
                className={styles.owner}
                href={`/account/${NFT.towner}`}
                onClick={(event) => {
                  event.preventDefault()
                  navigate(`/account/${NFT.towner}`)
                  window.scrollTo(0, 0)
                }}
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

                {!Blocked && !isMoreThanTablet &&
                    <Button
                        className={clsx(styles.button, styles.burn)}
                        onClick={() =>
                          sendAction(
                            'gf.nft',
                            'burnnft',
                            { id: NFT?.tid },
                          )
                        }
                    >
                        burn NFT
                    </Button>
                }
              </div>
          }

          <div className={styles.description}>
            <p className={styles.collection}>{NFT.cname}</p>

            {isOwner && account === NFT.cowner &&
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

          {!connected && (hasTimers || forSale) && <NFTActions nft={NFT} isOwner={isOwner} sendAction={sendAction}/>}

          {connected && <NFTActions nft={NFT} isOwner={isOwner} sendAction={sendAction}/>}
        </div>
      </div>
    )
  } else {
    return <></>
  }
}
