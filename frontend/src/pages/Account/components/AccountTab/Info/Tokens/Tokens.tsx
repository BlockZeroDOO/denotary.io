import React from "react";
import { useParams } from "react-router-dom";

import { ReactComponent as TokenIcon } from '../../../../../../assets/icons/tokenIcon.svg'
import { useAsync } from "../../../../../../hooks/useAsync";
import { getTokens } from "../../../../../../api";

import styles from "./Tokens.module.sass";

export const Tokens = () => {
  const { id } = useParams()

  const [tokens] = useAsync(async () => (
    id ? getTokens(id) : null
  ), [id]);

  return (
    <div className={styles.container}>
      <p>Account tokens</p>

      <div className={styles.tokenContainer}>

        {tokens && tokens.tokens.map((token, index) => {
          return (
            <div className={styles.token} key={index}>
              <TokenIcon className={styles.icon}/>
              <div className={styles.textBox}>
                <a
                  href={`/account/${token.contract}/`}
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
}
