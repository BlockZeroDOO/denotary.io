import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { getBridges, IBridges } from "api";
import { RootState } from "store";
import { clsx } from "library";
import tokenIcon from "icons/tokenIcon.png";

import { TokensTable } from "./TokensTable";

import styles from "./Bridges.module.sass";

export const Bridges = () => {
  const [bridges, setBridges] = useState<IBridges[]>([])
  const [openListId, setOpenListId] = React.useState<string | null>(null)

  const info = useSelector((state: RootState) => state.info.info)
  const navigate = useNavigate()

  const getBridgesData = async () => {
    try {
      const response = await getBridges();
      setBridges(response)
    } catch (e) {
    }
  }

  useEffect(() => {
    getBridgesData()
  }, []);

  const handleToggleList = (network: string) => {
    setOpenListId((prev) => (prev === network ? null : network));
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>bridge</h1>

      <div className={styles.bridges}>
        {bridges.length > 0 &&
          bridges.map((bridge) =>
            <div className={styles.item} key={bridge.network}>
              <div className={styles.heading}>
                <div className={styles.headingItem}>
                  <p className={styles.text}>Network</p>

                  <div className={styles.info}>
                    <img
                      src={`https://raw.githubusercontent.com/GlobalforceIO/ASSETS/${info?.network}/NETWORKS_ICONS/${bridge.network}.png`}
                      onError={({ currentTarget }) => {
                        currentTarget.onerror = null
                        currentTarget.src = tokenIcon
                      }}
                      alt='network'
                      className={styles.icon}
                    />
                    <p className={styles.name}>{bridge.network}</p>
                  </div>
                </div>

                <div className={styles.headingItem}>
                  <p className={styles.formTitle}>Liquidity</p>
                  <p className={styles.text}>{bridge.liquidity}</p>
                </div>

                <div className={styles.headingItem}>
                  <p className={styles.formTitle}>Cold wallet</p>
                  {bridge.hd_wallets.length > 0 &&
                      <a
                          className={styles.text}
                          href={bridge.hd_wallets[0].explorer}
                          target="_blank"
                          rel="noreferrer noopener"
                          style={{ color: 'var(--activeColor)' }}
                      >
                        {bridge.hd_wallets[0].wallet.slice(0, 11)}...
                      </a>
                  }

                  {bridge.hd_wallets.length > 1 &&
                      <div
                          onClick={() => handleToggleList(bridge.network)}
                          className={styles.listIconWrap}
                      >
                          <div className={clsx(styles.listIcon, [styles.open, openListId === bridge.network])}/>
                      </div>
                  }
                </div>

                {openListId === bridge.network &&
                    <div className={clsx(styles.list, [styles.opened, open])}>
                      {bridge.hd_wallets.slice(1).map((wallet) =>
                        <div className={styles.listItem} key={wallet.wallet}>
                          <p className={styles.formTitle}>Cold wallet</p>
                          <a
                            className={styles.text}
                            href={wallet.explorer}
                            target="_blank"
                            rel="noreferrer noopener"
                            style={{ color: 'var(--activeColor)' }}
                          >
                            {wallet.wallet.slice(0, 11)}...
                          </a>
                        </div>
                      )}
                    </div>
                }
              </div>

              <div className={styles.tokensMobile}>
                {bridge.tokens.length > 0 && bridge.tokens.map((token) =>
                  <div className={styles.tokenMobileItem} key={token.symbol}>
                    <div className={styles.block}>
                      <p className={styles.formTitle}>Token</p>
                    </div>

                    <div className={styles.info}>
                      <img
                        src={`https://raw.githubusercontent.com/GlobalforceIO/ASSETS/${info?.network}/TOKEN_ICONS/${token.contract}/${token.symbol}.png`}
                        onError={({ currentTarget }) => {
                          currentTarget.onerror = null
                          currentTarget.src = tokenIcon
                        }}
                        alt='token'
                        className={styles.icon}
                      />
                      <p className={styles.name}>{token.symbol}</p>
                    </div>

                    <div className={styles.formElement}>
                      <p className={styles.formTitle}>GF contract</p>
                      <a
                        className={styles.link}
                        href={`/account/${token.contract}`}
                        onClick={(event) => {
                          event.preventDefault()
                          navigate(`/account/${token.contract}`)
                          window.scrollTo(0, 0)
                        }}
                        style={{ color: 'var(--activeColor)' }}
                      >{token.contract}</a>
                    </div>

                    <div className={styles.formElement}>
                      <p className={styles.formTitle}>Main contract</p>

                      {token.main_contract === 'native'
                        ? <p className={styles.text}>{token.main_contract}</p>
                        : <a
                          href={token.main_contract_link}
                          target="_blank"
                          rel="noreferrer noopener"
                          style={{ color: 'var(--activeColor)' }}
                          className={styles.link}
                        >
                          {token.main_contract.slice(0, 13)}...
                        </a>
                      }
                    </div>

                    <div className={styles.formElement}>
                      <p className={styles.formTitle}>Price</p>
                      {/*<p className={styles.text}>{token.price}</p>*/}
                      <p className={styles.text}>-</p>
                    </div>

                    <div className={styles.formElement}>
                      <p className={styles.formTitle}>Balance</p>
                      <p className={styles.text}>{token.balance}</p>
                    </div>

                    <div className={styles.formElement}>
                      <p className={styles.formTitle}>USD</p>
                      <p className={styles.text}>{token.usd}</p>
                    </div>

                    <div className={styles.formElement}>
                      <p className={styles.formTitle}>Decimal</p>
                      <p className={styles.text}>{token.decimal}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className={styles.tokens}>
                {bridges && <TokensTable items={(bridge?.tokens).map((token) => ({
                  network: info ? info.network : 'mainnet',
                  symbol: token.symbol,
                  gfContract: token.contract,
                  mainContract: token.main_contract,
                  mainLink: token.main_contract_link,
                  price: token.price,
                  balance: token.balance,
                  usd: token.usd,
                  decimal: token.decimal,
                }))}/>}
              </div>
            </div>
          )}
      </div>
    </div>
  )
}
