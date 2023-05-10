import { Block } from "components/Block";
import { Card } from "components/Card";
import { NumberValue } from "components/NumberValue";
import { TOKEN_NAME } from "config";
import { clsx } from "library/clsx";
import { forwardRef } from "react";
import { infoStorage } from "storage/info";

import { ReactComponent as IconBox } from "./img/iconBox.svg";
import { ReactComponent as IconTick } from "./img/iconTick.svg";
import { ReactComponent as IconUser } from "./img/iconUser.svg";
import { ReactComponent as IconWallet } from "./img/iconWallet.svg";
import styles from "./NetworkStats.module.sass";

export type TNetworkStatsProps = TForwardProps<{

}, 'div', 'title' | 'children'>;

export const NetworkStats = forwardRef<HTMLDivElement, TNetworkStatsProps>(
  (
    {
      ...props
    },
    ref
  ) => {
    const [info] = infoStorage.useState();

    return (
      <Block ref={ref} title={'Network Stats'} {...props}>
        <div className={styles.grid}>
          <Card isDark className={clsx(styles.child, styles.big)}>
            <div className={clsx(styles.item, styles.bigchild)}>
              <NumberValue
                title="Price"
                className={styles.number}
                value={+(info.market?.price ?? 0)}
                precision={6}
                sufix="$" />
            </div>

            <div className={clsx(styles.item, styles.bigchild)}>
              <NumberValue
                title="Market cap"
                className={styles.number}
                value={+(info.network_stats?.market_cap ?? 0)}
                precision={4}
                sufix="$" />
            </div>
          </Card>

          <Card className={styles.child}>
            <div className={styles.item}>
              <IconBox />
              <NumberValue
                title="Total Blocks [Max trx:26]"
                className={styles.number}
                value={+(info.last_block_number ?? 0)} />
            </div>
          </Card>

          <Card className={styles.child}>
            <div className={styles.item}>
              <IconWallet />
              <NumberValue
                title="HOLD"
                className={styles.number}
                value={+((info.coffe_hold.total_staked ?? '').split(/\s+/)[0] ?? 0)}
                precision={4}
                sufix={TOKEN_NAME} />
            </div>
          </Card>

          <Card className={styles.child}>
            <div className={styles.item}>
              <IconUser />
              <NumberValue
                title="Total Producers"
                className={styles.number}
                value={+(info.global.last_producer_schedule_size ?? 0)} />
            </div>
          </Card>

          <Card className={styles.child}>
            <div className={styles.item}>
              <IconTick />
              <NumberValue
                title="Total Addresses"
                className={styles.number}
                value={+(info.network_stats.user_count ?? 0)} />
            </div>
          </Card>
        </div>
      </Block>
    );
  }
);