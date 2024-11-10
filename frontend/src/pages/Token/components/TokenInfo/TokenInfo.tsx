import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import { fromUnixTime } from "date-fns";
import { LineChart, CartesianGrid, XAxis, YAxis, Line, ResponsiveContainer } from "recharts";
import { PieChart } from "@mui/x-charts";

import { formatDate } from "library";
import { RootState } from "store";
import { Card, Tag, TagColor } from "components";
import tokenIcon from "icons/tokenIcon.png";

import styles from "./TokenInfo.module.sass";

export const TokenInfo = () => {
  const info = useSelector((state: RootState) => state.info.info)
  const token = useSelector((state: RootState) => state.token.token)

  const pieData = useMemo(() => {
    const chart_issued = Number(token?.chart_issued)

    return token?.holders.map((item) => {
      let percent = 0
      const balance = Number(item.balance.split(' ')[0])

      if (chart_issued > 0) {
        percent = (balance * 100) / chart_issued
      }

      return ({
        id: item.account,
        value: item.amount,
        label: `${item.account}: ${item.balance} ${percent.toFixed(0)}%`
      })
    })
  }, [token])

  const chartData = useMemo(() => {
    return token?.rates.map((item) => ({
      price: Number(item.price.split(' ')[0]),
      last_update: `${formatDate(fromUnixTime(item.last_update).toString(), 'd MMM')}`
    }))
  }, [token])

  const priceDate = token ? fromUnixTime(token.price.last_update).toString() : ''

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
          {token && formatDate(token.account.created_time, 'yyyy-MM-dd HH:mm')}
        </div>

        <div className={styles.headingItem}>
          <p className={styles.itemTitle}>Balance</p>
          {token?.account.balance}
        </div>

        <div className={styles.headingItem}>
          <p className={styles.itemTitle}>USD Value</p>
          {token && token?.account.usdt.split(' ')[0]} $
        </div>
      </div>

      {token && token.tokens && token.tokens.length > 0 &&
          <div className={styles.tokens}>
              <p className={styles.tokensTitle}>Account tokens</p>

              <div className={styles.tokenContainer}>
                {token.tokens.map((tokenItem, index) => {
                  return (
                    <div className={styles.tokenItem} key={index}>
                      <img
                        src={`https://raw.githubusercontent.com/GlobalforceIO/ASSETS/${info?.network}/TOKEN_ICONS/${tokenItem.contract}/${tokenItem.symbol}.png`}
                        onError={({ currentTarget }) => {
                          currentTarget.onerror = null
                          currentTarget.src = tokenIcon
                        }}
                        alt='token'
                        className={styles.tokenIcon}
                      />

                      <div className={styles.tokenTextBox}>
                        <div className={styles.tokenTitleBox}>
                          {tokenItem.swap_token && <div className={styles.trusted}/>}
                          {tokenItem.contract}
                        </div>
                        <p className={styles.tokenBalance}>{tokenItem.amount}</p>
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

        {pieData &&
            <PieChart
                series={[{ data: pieData, valueFormatter: () => '', innerRadius: 40, }]}
                slotProps={{ legend: { hidden: true } }}
                height={200}
                margin={{ right: -10 }}
            />
        }

        {chartData &&
            <div className={styles.chart}>
                <ResponsiveContainer>
                    <LineChart data={chartData}>
                        <CartesianGrid vertical={false} strokeDasharray='100% 1' strokeOpacity={0.3}/>
                        <XAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{
                              opacity: '.5',
                              fontSize: '12px',
                              fontWeight: '500'
                            }}
                            dataKey="last_update"
                            padding={{ left: 30 }}
                        />
                        <YAxis
                            domain={["dataMin", 'dataMax']}
                            axisLine={false}
                            tickLine={false}
                            tick={{
                              opacity: '.5',
                              fontSize: '12px',
                              fontWeight: '500'
                            }}
                        />
                        <Line type="monotone" dataKey='price' stroke="#0EA4F5" dot={false}/>
                    </LineChart>
                </ResponsiveContainer>
            </div>
        }
      </div>
    </Card>
  )
}
