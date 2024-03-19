import React from "react";
import { useParams } from "react-router-dom";

import tokenIcon from '../../../../../../assets/icons/tokenIcon.png'
import { useAsync } from "../../../../../../hooks";
import { getTokens } from "../../../../../../api";
import { infoStorage } from "../../../../../../storage/info";

import styles from "./Tokens.module.sass";

export const Tokens = () => {
  const [info] = infoStorage.useState();

  const { id } = useParams()

  const [tokens] = useAsync(async () => (
    id ? getTokens(id) : null
  ), [id]);

  if (tokens && tokens.tokens.length > 0) {
    return (
      <div className={styles.container}>
        <p>Account tokens</p>

        <div className={styles.tokenContainer}>

          {tokens && tokens.tokens.map((token, index) => {
            return (
              <div className={styles.token} key={index}>
                <a href={`/token/${token.contract}?symbol=${token.symbol}`}>
                  <img
                    src={`https://raw.githubusercontent.com/GlobalforceIO/ASSETS/${info.network}/TOKEN_ICONS/${token.contract}/${token.symbol}.png`}
                    onError={({ currentTarget }) => {
                      currentTarget.onerror = null
                      currentTarget.src = tokenIcon
                    }}
                    alt='token'
                    className={styles.icon}
                  />
                </a>


                <div className={styles.textBox}>
                  <div className={styles.titleBox}>
                    {token.swap_token && <div className={styles.trusted}/>}

                    <a
                      href={`/token/${token.contract}?symbol=${token.symbol}`}
                      className={styles.link}
                    >
                      {token.contract}
                    </a>
                  </div>

                  <span style={{ opacity: '.5' }}>{token.amount} {token.symbol}</span>
                </div>
              </div>
            )
          })}

        </div>
      </div>
    )
  } else {
    return <></>
  }
}
