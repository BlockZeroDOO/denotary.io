import React from "react";
import { useNavigate } from "react-router-dom";

import { makeTable } from "components";
import tokenIcon from "icons/tokenIcon.png";

import styles from "./Bridges.module.sass";

interface ITokenItem {
  network: string;
  symbol: string
  gfContract: string;
  mainContract: string;
  mainLink: string
  price: string;
  balance: string
  usd: string
  decimal: number
}

export const TokensTable = makeTable<ITokenItem>([
  {
    head: 'Token',
    value: token =>
      <div className={styles.info}>
        <img
          src={`https://raw.githubusercontent.com/GlobalforceIO/ASSETS/${token.network}/TOKEN_ICONS/${token.gfContract}/${token.symbol}.png`}
          onError={({ currentTarget }) => {
            currentTarget.onerror = null
            currentTarget.src = tokenIcon
          }}
          alt='token'
          className={styles.icon}
        />
        <p className={styles.name}>{token.symbol}</p>
      </div>
  },
  {
    head: 'GF Contract',
    value: token => {
      const navigate = useNavigate()

      return (
        <a
          className={styles.link}
          href={`/token/${token.gfContract}?symbol=${token.symbol}`}
          onClick={(event) => {
            event.preventDefault()
            navigate(`/token/${token.gfContract}?symbol=${token.symbol}`)
            window.scrollTo(0, 0)
          }}
          style={{ color: 'var(--activeColor)' }}
        >
          {token.gfContract}
        </a>
      )
    }
  },
  {
    head: 'Main contract',
    value: token => {
      if (token.mainContract === 'native') {
        return (
          <p className={styles.text}>{token.mainContract}</p>)
      } else {
        return (
          <a
            href={token.mainLink}
            target="_blank"
            rel="noreferrer noopener"
            style={{ color: 'var(--activeColor)' }}
            className={styles.link}
          >
            {token.mainContract.slice(0, 13)}...
          </a>
        )
      }
    }
  },
  {
    head: 'Price',
    value: token => <p className={styles.text}>{token.price}</p>
  },
  {
    head: 'Balance',
    value: token => <div className={styles.text}>{token.balance}</div>
  },
  {
    head: 'USD',
    value: token => <div className={styles.text}>{token.usd}</div>
  },
  {
    head: 'Decimal',
    value: token => <div className={styles.text}>{token.decimal}</div>
  },
]);
