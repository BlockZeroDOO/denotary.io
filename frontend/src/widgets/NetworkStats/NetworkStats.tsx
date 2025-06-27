import { forwardRef } from "react";
import { useSelector } from "react-redux";

import { clsx } from "library";
import { Block, Card, NumberValue } from "components";
import { RootState } from "store";
import { ReactComponent as AccountIcon } from "icons/accountIcon.svg";
import { ReactComponent as BlockIcon } from "icons/blockIcon.svg";
import { ReactComponent as WalletIcon } from "icons/walletIcon.svg";
import { ReactComponent as UserIcon } from "icons/userIcon.svg";
import { ReactComponent as TickIcon } from "icons/tickIcon.svg";

import styles from "./NetworkStats.module.sass";

export type TNetworkStatsProps = TForwardProps<{}, 'div', 'title' | 'children'>;

export const NetworkStats = forwardRef<HTMLDivElement, TNetworkStatsProps>(
  (
    {
      ...props
    },
    ref
  ) => {
    const info = useSelector((state: RootState) => state.info.info)
    const testnet = useSelector((state: RootState) => state.info.testnet)

    return (
      <Block ref={ref} {...props}>
        <div className={styles.grid}>

          <div className={clsx(styles.item, styles.heading)}>
            <p className={styles.title}>network stats</p>
            {testnet &&
                <div className={styles.networkWrap}>
                    <p className={styles.network}>TestNet</p>
                    <div className={styles.networkIcon}/>
                </div>
            }
          </div>

          <div className={clsx(styles.item, styles.big)}>
            {
              !testnet && (
                <>
                  <NumberValue
                    title="Price"
                    value={+(info?.market?.price ?? 0)}
                    precision={6}
                    sufix="$"
                    isLight
                  />

                  <NumberValue
                    title="Market cap"
                    value={+(info?.network_stats?.market_cap ?? 0)}
                    precision={4}
                    sufix="$"
                    isLight
                  />
                </>
              )
            }
          </div>

          <Card isDark className={clsx(styles.item, styles.card)}>
            <div className={styles.iconWrap}>
              <BlockIcon className={styles.icon}/>
            </div>

            <div className={styles.cardText}>
              <p className={styles.cardTitle}>Total Blocks [Max trxpb: {info?.network_stats?.max_trx ?? 0}]</p>
              <p className={styles.cardValue}>{info?.last_block_number ?? 0}</p>
            </div>
          </Card>

          <Card isDark className={clsx(styles.item, styles.card)}>
            <div className={styles.iconWrap}>
              <WalletIcon className={styles.icon}/>
            </div>

            <div className={styles.cardText}>
              <p className={styles.cardTitle}>globalforce hold</p>
              <p className={styles.cardValue}>{info?.chain_hold?.total_staked ?? 0}</p>
            </div>

            <div className={styles.usersCount}>
              <div className={styles.userIcon}><AccountIcon/></div>
              <p className={styles.count}>{info?.chain_hold?.total_accounts ?? 0}</p>
            </div>
          </Card>

          <Card isDark className={clsx(styles.item, styles.card)}>
            <div className={styles.iconWrap}>
              <UserIcon className={styles.icon}/>
            </div>

            <div className={styles.cardText}>
              <p className={styles.cardTitle}>Total Producers</p>
              <p className={styles.cardValue}>{info?.network_config?.payproduce?.totalbp ?? 0}</p>
            </div>
          </Card>

          <Card isDark className={clsx(styles.item, styles.card)}>
            <div className={styles.iconWrap}>
              <TickIcon className={styles.icon}/>
            </div>

            <div className={styles.cardText}>
              <p className={styles.cardTitle}>Total Addresses</p>
              <p className={styles.cardValue}>{info?.network_stats?.user_count ?? 0}</p>
            </div>
          </Card>
        </div>
      </Block>
    );
  }
);
