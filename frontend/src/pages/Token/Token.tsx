import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { makeApp } from "../../App";
import { getActions, getToken, IActionDetailed } from "api";
import { useQuery } from "hooks";
import { RootState } from "store";
import { clsx, formatDate } from "library";
import { Button, makeTable } from "components";

import { setToken } from "./Token.slice";
import { NetworkStatus, TokenInfo } from "./components";

import styles from "./Token.module.sass";

export const TokenPage = makeApp(() => {
  const [actions, setActions] = useState<IActionDetailed[]>([])
  const [skip, setSkip] = useState(0)

  const { id } = useParams()

  const dispatch = useDispatch()
  const token = useSelector((state: RootState) => state.token.token)

  const query = useQuery()

  const symbol = query.get('symbol')

  const getTokenData = async () => {
    if (id && symbol) {
      await getToken(id, symbol)
        .then((response) => {
          if (response.error) {
            window.location.href = '/404'
          } else {
            dispatch(setToken(response))
          }
        })
    } else {
      window.location.href = '/404'
    }
  }

  useEffect(() => {
    getTokenData()
  }, [])

  useEffect(() => {
    if (id) {
      getActions(id, 9, skip, `${id}:transfer`)
        .then((response) => {
          setActions([...actions, ...response.actions])
        })
    }
  }, [skip])

  return (
    <div className={styles.container}>
      <div className={styles.heading}>
        <div className={styles.mainInfo}>
          <h3 className={styles.title}>token {token?.token_symbol}</h3>

          <div className={styles.stats}>
            <div className={styles.statRow}>
              <p className={styles.statText}>Supply</p>
              <p className={styles.statText}>{token?.stat.supply}</p>
            </div>

            <div className={styles.statRow}>
              <p className={styles.statText}>Max Supply</p>
              <p className={styles.statText}>{token?.stat.max_supply}</p>
            </div>

            <div className={styles.statRow}>
              <p className={styles.statText}>Issuer</p>
              <a
                className={clsx(styles.statText, styles.statLink)}
                href={`/account/${token?.stat.issuer}/`}
              >
                {token?.stat.issuer}
              </a>
            </div>
          </div>
        </div>

        <TokenInfo/>
      </div>

      <NetworkStatus/>

      <div className={styles.transactions}>
        <h3 className={styles.title}>transactions</h3>

        <div className={styles.table}>
          {actions && <TransactionsTable items={actions}/>}
        </div>

        {actions.length > 0 &&
            <div className={styles.buttonWrap}>
                <Button onClick={() => setSkip(skip + 9)}>load more data</Button>
            </div>
        }
      </div>
    </div>
  )
})

const TransactionsTable = makeTable<IActionDetailed>([
  {
    head: '#',
    value: (_, i) => i + 1
  },
  {
    head: 'TrxId',
    className: styles.link,
    value: action =>
      <a
        href={`/transaction/${action.trx_id}`}
        className={styles.link}
      >
        {action.trx_id.slice(0, 8)}
      </a>
  },
  {
    head: 'From',
    className: styles.name,
    value: action =>
      <a
        href={`/account/${action.act.data.from}/`}
        className={styles.name}
      >
        {action.act?.data?.from}
      </a>
  },
  {
    head: 'To',
    className: styles.name,
    value: action =>
      <a
        href={`/account/${action.act.data.to}/`}
        className={styles.name}
      >
        {action.act?.data?.to}
      </a>
  },
  {
    head: 'Quantity',
    className: styles.bigValue,
    value: action => action.act?.data?.quantity
  },
  {
    head: 'Date',
    className: styles.bigValue,
    value: action => formatDate(action.timestamp, 'yyyy.MM.dd hh:mm:ss aa')
  },
]);
