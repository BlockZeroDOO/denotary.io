import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { fromUnixTime } from "date-fns";
import { LineChart, CartesianGrid, XAxis, YAxis, Line, ResponsiveContainer } from "recharts";

import { Card, Tag, TagColor } from "../../../../components";
import { RootState } from "../../../../store";
import tokenIcon from "../../../../assets/icons/tokenIcon.png";
import { infoStorage } from "../../../../storage/info";
import { formatDate } from "../../../../library";

import styles from "./TokenInfo.module.sass";

export const TokenInfo = () => {
  const [chartData, setChartData] = useState([])
  const [info] = infoStorage.useState();

  const token = useSelector((state: RootState) => state.token.token)

  const priceDate = token ? fromUnixTime(token.price.last_update).toString() : ''

  useEffect(() => {
    if (token && token.rates.length > 0) {
      for (let i = 0; i <= token.rates.length; i++) {

      }
    }
  }, [token])

  // console.log(fromUnixTime(1692709682).getDate())

  const data = [
    {
      "contract": "eosio.token",
      "price": "0.0010 USDT",
      "last_update": 1692709682
    },
    {
      "contract": "eosio.token",
      "price": "0.0011 USDT",
      "last_update": 1692709682
    },
    {
      "contract": "eosio.token",
      "price": "0.0012 USDT",
      "last_update": 1692709683
    },
    {
      "contract": "eosio.token",
      "price": "0.0012 USDT",
      "last_update": 1696621193
    }
  ]

  return (
    <Card className={styles.container}>
      <div className={styles.heading}>
        <div className={styles.headingItem}>
          <p className={styles.itemTitle}>Name</p>
          {token?.token_contract}
        </div>

        <div className={styles.headingItem}>
          <p className={styles.itemTitle}>Type</p>
          <Tag value={'contract'} color={TagColor.Green}/>
        </div>

        <div className={styles.headingItem}>
          <p className={styles.itemTitle}>Created time</p>
          2020-05-02 01:57
        </div>

        <div className={styles.headingItem}>
          <p className={styles.itemTitle}>Balance</p>
          70 GFL
        </div>

        <div className={styles.headingItem}>
          <p className={styles.itemTitle}>USD Value</p>
          0.0070$
        </div>
      </div>

      {token && token.tokens.length > 0 &&
          <div className={styles.tokens}>
              <p className={styles.tokensTitle}>Account tokens</p>

              <div className={styles.tokenContainer}>
                {token.tokens.map((tokenItem, index) => {
                  return (
                    <div className={styles.tokenItem} key={index}>
                      <img
                        src={`https://raw.githubusercontent.com/GlobalforceIO/ASSETS/${info.network}/TOKEN_ICONS/${tokenItem.contract}/${tokenItem.symbol}.png`}
                        onError={({ currentTarget }) => {
                          currentTarget.onerror = null
                          currentTarget.src = tokenIcon
                        }}
                        alt='token'
                        className={styles.tokenIcon}
                      />

                      <div className={styles.tokenTextBox}>
                        {tokenItem.contract}
                        <p className={styles.tokenBalance}>{tokenItem.amount} {tokenItem.symbol}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
          </div>
      }

      <div className={styles.info}>
        <div className={styles.infoPrice}>
          <div className={styles.priceRow}>
            <p>Contract</p>
            {token?.price.contract}
          </div>

          <div className={styles.priceRow}>
            <p>Trade Symbol</p>
            {token?.price.trade}
          </div>

          <div className={styles.priceRow}>
            <p>Decimal</p>
            {token?.price.decimal}
          </div>

          <div className={styles.priceRow}>
            <p>Price</p>
            {token?.price.price}
          </div>

          <div className={styles.priceRow}>
            <p>Last Update</p>
            {formatDate(priceDate, 'MM/dd/yyyy HH:mm')}
          </div>
        </div>

        <div className={styles.chart}>
          <ResponsiveContainer>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray={'1'}/>
              <XAxis dataKey="last_update" padding={{ left: 30 }}/>
              <YAxis/>
              <Line type="monotone" dataKey='price' stroke="#0EA4F5" dot={false}/>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Card>
  )
}
