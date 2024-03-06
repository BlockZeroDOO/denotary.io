import React from "react";
import { useParams } from "react-router-dom";

import tokenIcon from '../../../../../../assets/icons/tokenIcon.png'
import { useAsync } from "../../../../../../hooks/useAsync";
import { getTokens } from "../../../../../../api";
import { infoStorage } from "../../../../../../storage/info";

import styles from "./Tokens.module.sass";
import { useSelector } from "react-redux";
import { RootState } from "../../../../../../store/store";

export const Tokens = () => {
  const [info] = infoStorage.useState();

  const { id } = useParams()

  const account = useSelector((state: RootState) => state.account.account)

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
                <img
                  src={`https://raw.githubusercontent.com/GlobalforceIO/ASSETS/${info.network}/TOKEN_ICONS/${token.contract}/${token.symbol}.png`}
                  onError={({ currentTarget }) => {
                    currentTarget.onerror = null
                    currentTarget.src = tokenIcon
                  }}
                  alt='token'
                  className={styles.icon}
                />
                <div className={styles.textBox}>
                  <a
                    href={account?.swap_token ? '/token' : `/account/${token.contract}/`}
                    className={styles.link}
                  >
                    {token.contract}
                  </a>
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
