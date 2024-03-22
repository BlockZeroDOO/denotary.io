import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { makeApp } from "../../App";
import { getToken } from "../../api";
import { useQuery } from "../../hooks";
import { RootState } from "../../store";
import { clsx } from "../../library";

import { setToken } from "./Token.slice";
import { NetworkStatus, TokenInfo } from "./components";

import styles from "./Token.module.sass";

export const TokenPage = makeApp(() => {
  const { id } = useParams()
  const navigate = useNavigate()

  const dispatch = useDispatch()
  const token = useSelector((state: RootState) => state.token.token)

  const query = useQuery()

  const symbol = query.get('symbol')

  const getTokenData = async () => {
    if (id && symbol) {
      await getToken(id, symbol)
        .then((response) => {
          if (response.error) {
            navigate('/404')
          } else {
            dispatch(setToken(response))
          }
        })
    }
  }

  useEffect(() => {
    getTokenData()
  }, [])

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

      {/*<div className={styles.transactions}>*/}
      {/*  <h3 className={styles.title}>transactions</h3>*/}

      {/*  <div className={styles.table}></div>*/}
      {/*</div>*/}
    </div>
  )
})
