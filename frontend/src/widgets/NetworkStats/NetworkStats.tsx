import { forwardRef } from "react";

import { clsx } from "library/clsx";
import { infoStorage } from "storage/info";
import { Block, Card, NumberValue } from "../../components";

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
    const [info] = infoStorage.useState();

    return (
      <Block ref={ref} {...props}>
        <div className={styles.grid}>

          <div className={styles.item}>
            <p className={styles.title}>network stats</p>
          </div>

          <div className={clsx(styles.item, styles.big)}>
            <NumberValue
              title="Price"
              value={+(info.market?.price ?? 0)}
              precision={6}
              sufix="$"
              isLight
            />

            <NumberValue
              title="Market cap"
              value={+(info.network_stats?.market_cap ?? 0)}
              precision={4}
              sufix="$"
              isLight
            />
          </div>

          <Card isDark className={clsx(styles.item, styles.card)}>
            <IconBox/>
            <NumberValue
              title="Total Blocks [Max trx:26]"
              value={+(info.last_block_number ?? 0)}
            />
          </Card>

          <Card isDark className={clsx(styles.item, styles.card)}>
            <IconWallet/>
            <div className={styles.cardContent}>
              <p className={styles.cardTitle}>globalforce hold</p>
              <p className={styles.cardText}>{info.chain_hold.total_staked}</p>
            </div>
          </Card>

          <Card isDark className={clsx(styles.item, styles.card)}>
            <IconUser/>
            <NumberValue
              title="Total Producers"
              value={+(info.global.last_producer_schedule_size ?? 0)}/>
          </Card>

          <Card isDark className={clsx(styles.item, styles.card)}>
            <IconTick/>
            <NumberValue
              title="Total Addresses"
              value={+(info.network_stats.user_count ?? 0)}/>
          </Card>
        </div>
      </Block>
    );
  }
);
