import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { io } from "socket.io-client";

import { AccountTab, ContractTab, NFTTab } from "./components";

import { makeApp } from "../../App";
import { clsx } from "../../library";
import { getAccount, IAccount } from "../../api";

import styles from "./Account.module.sass";
import { infoStorage } from "../../storage/info";

export const AccountPage = makeApp(() => {
  const [tab, setTab] = useState<'account' | 'contract' | 'NFTItem'>('account')
  const [account, setAccount] = useState<IAccount>()

  const [info] = infoStorage.useState();

  const { id } = useParams()
  const navigate = useNavigate()

  const URL = info.network === 'testnet' ? 'https://history.dev.globalforce.io' : 'https://history.globalforce.io'

  useEffect(() => {
    if (id) {
      getAccount(id)
        .then((response) => {
          setAccount(response)
        })
    }
  }, [])

  useEffect(() => {
    if (account && !account.account) {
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

  if (!account?.account) {
    return <></>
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

        {account.contract.tables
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

      {tab === 'account' && <AccountTab account={account}/>}
      {tab === 'contract' && <ContractTab contract={account.contract} name={account.account.account_name}/>}
      {tab === 'NFTItem' && <NFTTab account={account.account.account_name}/>}
    </div>
  )
})
