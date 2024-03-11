import React from "react";
import { useSelector } from "react-redux";

import { Card, makeTable } from "../../../../components";
import { RootState } from "../../../../store";
import { clsx } from "../../../../library";
import { infoStorage } from "../../../../storage/info";
import tokenIcon from "../../../../assets/icons/tokenIcon.png";

import styles from "./NetworkStatus.module.sass";

interface INetworkItem {
  currentNetwork: string
  network: string;
  liquidity: string;
  minSwapin: string;
  transferFee: string;
  swapoutFee: string;
}

const NetworksTable = makeTable<INetworkItem>([
  {
    head: 'Network',
    value: network => <div style={{ display: 'flex' }}>
      <img
        src={`https://raw.githubusercontent.com/GlobalforceIO/ASSETS/testnet/NETWORKS_ICONS/${network.network}.png`}
        onError={({ currentTarget }) => {
          currentTarget.onerror = null
          currentTarget.src = tokenIcon
        }}
        alt='network'
        style={{ width: '42px' }}
      />
      {network.network}
    </div>
  },
  {
    head: 'Liquidity',
    value: network => <p>{network.liquidity}</p>
  },
  {
    head: 'Min. Swapin',
    value: network => <p>{network.minSwapin}</p>
  },
  {
    head: 'Transfer fee',
    value: network => <p>{network.transferFee}</p>
  },
  {
    head: 'Swapout fee',
    value: network => <p>{network.swapoutFee}</p>
  },
]);

export const NetworkStatus = () => {
  const [info] = infoStorage.useState();

  const token = useSelector((state: RootState) => state.token.token)

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>network status</h3>

      <Card className={styles.info}>
        <p className={styles.infoNetwork}>
          <span style={{ opacity: '.3' }}>Network:</span>
          &nbsp;{token?.swap_config.token}
        </p>

        <div className={styles.tags}>
          <div className={clsx(styles.tag, [styles.activeTag, !!token?.swap_config.fee_enabled])}>fee</div>
          <div className={clsx(styles.tag, [styles.activeTag, !!token?.swap_config.swapin_enabled])}>swapin</div>
          <div className={clsx(styles.tag, [styles.activeTag, !!token?.swap_config.swapout_enabled])}>swapout</div>
          <div className={clsx(styles.tag, [styles.activeTag, !!token?.swap_config.global_swap_period_enabled])}>global
            swap
          </div>
        </div>
      </Card>

      {token && <NetworksTable items={(token.swap_config.networks).map((network) => ({
        currentNetwork: info.network,
        network: network.network,
        liquidity: network.network,
        minSwapin: network.network,
        transferFee: network.transfer.toString(),
        swapoutFee: network.swapout.toString()
      }))}/>}
    </div>
  )
}
