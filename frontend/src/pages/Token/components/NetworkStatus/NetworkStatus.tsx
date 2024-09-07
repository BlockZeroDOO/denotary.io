import React from "react";
import { useSelector } from "react-redux";
import { fromUnixTime } from "date-fns";

import { Card, makeTable } from "components";
import { RootState } from "store";
import { clsx, formatDate } from "library";
import tokenIcon from "icons/tokenIcon.png";

import styles from "./NetworkStatus.module.sass";

interface INetworkItem {
  globalNetwork: string
  network: string;
  liquidity: string;
  minSwapin: string;
  transferFee: string;
  swapoutFee: string;
}

const NetworksTable = makeTable<INetworkItem>([
  {
    head: 'Network',
    value: network =>
      <div className={styles.cell}>
        <img
          src={`https://raw.githubusercontent.com/GlobalforceIO/ASSETS/${network.globalNetwork}/NETWORKS_ICONS/${network.network}.png`}
          onError={({ currentTarget }) => {
            currentTarget.onerror = null
            currentTarget.src = tokenIcon
          }}
          alt='network'
          className={styles.networkIcon}
        />
        {network.network}
      </div>
  },
  {
    head: 'Liquidity',
    value: network => <div className={styles.cell}>{network.liquidity}</div>
  },
  {
    head: 'Min. Swapin',
    value: network => <div className={styles.cell}>{network.minSwapin}</div>
  },
  {
    head: 'Transfer fee',
    value: network => <div
      className={styles.cell}>{network.transferFee} {network.globalNetwork === 'testnet' ? 'GFT' : 'GFL'}</div>
  },
  {
    head: 'Swapout fee',
    value: network => <div
      className={styles.cell}>{network.swapoutFee} {network.globalNetwork === 'testnet' ? 'GFT' : 'GFL'}</div>
  },
]);

export const NetworkStatus = () => {
  const info = useSelector((state: RootState) => state.info.info)
  const token = useSelector((state: RootState) => state.token.token)

  const lastDate = token?.swap_config && token.swap_config.global_last_swap > 0 ? fromUnixTime(token.swap_config.global_last_swap).toString() : ''

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>network status</h3>

      <Card className={styles.info}>
        <p className={styles.infoNetwork}>
          <span style={{ opacity: '.3' }}>Network:</span>
          &nbsp;{token?.swap_config?.token}
        </p>

        <div className={styles.tags}>
          <div className={clsx(styles.tag, [styles.activeTag, !!token?.swap_config?.fee_enabled])}>fee</div>
          <div className={clsx(styles.tag, [styles.activeTag, !!token?.swap_config?.swapin_enabled])}>swapin</div>
          <div className={clsx(styles.tag, [styles.activeTag, !!token?.swap_config?.swapout_enabled])}>swapout</div>
          <div className={clsx(styles.tag, [styles.activeTag, !!token?.swap_config?.global_swap_period_enabled])}>global
            swap
          </div>

          <div className={styles.period}>
            <p>LAST {formatDate(lastDate, 'MM/dd/yyyy HH:mm')}</p>
            <p>PERIOD {token?.swap_config?.global_swap_period}s</p>
          </div>
        </div>

        <div className={styles.accountPeriod}>
          <div
            className={clsx(styles.tag, [styles.activeTag, !!token?.swap_config?.account_swap_period_enabled])}>account
          </div>
          <p>PERIOD: {token?.swap_config?.account_swap_period}s</p>
        </div>
      </Card>

      <div className={styles.table}>
        {token && token.swap_config?.networks && <NetworksTable items={(token.swap_config.networks).map((network) => ({
          globalNetwork: info ? info.network : 'mainnet',
          network: network.network,
          liquidity: network.available,
          minSwapin: network.min_swapin,
          transferFee: network.transfer,
          swapoutFee: network.swapout
        }))}/>}
      </div>
    </div>
  )
}
