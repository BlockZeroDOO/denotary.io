import { forwardRef } from "react";
import { useSelector } from "react-redux";

import { clsx } from "library";
import { Block, Card, NumberValue } from "components";
import { RootState } from "store";
import { ReactComponent as AccountIcon } from "icons/accountIcon.svg";

import { ReactComponent as IconBox } from "./img/iconBox.svg";
import { ReactComponent as IconTick } from "./img/iconTick.svg";
import { ReactComponent as IconUser } from "./img/iconUser.svg";
import { ReactComponent as IconWallet } from "./img/iconWallet.svg";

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

    return (
      <Block ref={ref} {...props}>
        <div className={styles.grid}>

          <div className={clsx(styles.item, styles.heading)}>
            <p className={styles.title}>network stats</p>
            {info?.network === 'testnet' &&
                <div className={styles.networkWrap}>
                    <p className={styles.network}>TestNet</p>
                    <div className={styles.networkIcon}/>
                </div>
            }
          </div>

          <div className={clsx(styles.item, styles.big)}>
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
          </div>

          <Card isDark className={clsx(styles.item, styles.card)}>
            <IconBox/>

            <NumberValue
              title={`Total Blocks [Max trx:${info?.network_stats?.max_trx ?? 0}]`}
              value={+(info?.last_block_number ?? 0)}
            />
          </Card>

          <Card isDark className={clsx(styles.item, styles.card)}>
            <IconWallet/>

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
            <IconUser/>
            <NumberValue
              title="Total Producers"
              value={+(info?.last_producer_size ?? 0)}/>
          </Card>

          <Card isDark className={clsx(styles.item, styles.card)}>
            <IconTick/>
            <NumberValue
              title="Total Addresses"
              value={+(info?.network_stats?.user_count ?? 0)}/>
          </Card>
        </div>
      </Block>
    );
  }
);
