import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { io } from "socket.io-client";

import { AccountTab, ContractTab, NFTTab } from "./components";

import { makeApp } from "../../App";
import { clsx } from "../../library";
import { getAccount } from "../../api";
import { infoStorage } from "../../storage/info";
import { RootState } from "../../store/store";
import { setAccount } from "./Account.slice";

import styles from "./Account.module.sass";

export const AccountPage = makeApp(() => {
  const [tab, setTab] = useState<'account' | 'contract' | 'NFTItem'>('account')
  const [info] = infoStorage.useState();

  const { id } = useParams()
  const navigate = useNavigate()

  const dispatch = useDispatch()
  const account = useSelector((state: RootState) => state.account.account)

  const URL = info.network === 'testnet' ? 'https://history.dev.globalforce.io' : 'https://history.globalforce.io'

  useEffect(() => {
    if (id) {
      getAccount(id)
        .then((response) => {
          dispatch(setAccount(response))
        })
    }
  }, [])

  useEffect(() => {
    if (account && (account.account.code || account.account.statusCode)) {
      navigate('/404')
    }

    const socket = io(URL, { path: '/wssbot' });

    if (account?.contract.tables) {
      socket.on(`dapps_subscribe_${account.account.account_name}`, function (event: any) {
        console.log('dapps_subscribe', event)
      });
    } else {
      socket.on('full_subscribe', function (event: any) {
        console.log('full_subscribe', event)
      });
    }

    return () => {
      socket.close()
    }
  }, [account])

  if (account?.account.code || account?.account.statusCode) {
    // return <></>
    navigate('/404')
  }

  return (
    <div className={styles.container}>
      <div className={styles.titleBox}>
        <span
          className={clsx(styles.title, [styles.active, tab === 'account'])}
          onClick={() => setTab('account')}
        >
          Account
        </span>

        {account?.contract.tables
          &&
            <span
                className={clsx(styles.title, [styles.active, tab === 'contract'])}
                onClick={() => setTab('contract')}
            >
              Contract
            </span>
        }

        <span
          className={clsx(styles.title, [styles.active, tab === 'NFTItem'])}
          onClick={() => setTab('NFTItem')}
        >
          NFT
        </span>
      </div>

      {tab === 'account' && <AccountTab/>}
      {tab === 'contract' && <ContractTab/>}
      {tab === 'NFTItem' && <NFTTab/>}
    </div>
  )
})
