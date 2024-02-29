import { makeApp } from "App";
import { Producers } from "widgets/Producers";
import { infoStorage } from "../../storage/info";
import { ReactComponent as RAMIcon } from '../../assets/icons/RAMIcon.svg'
import { ReactComponent as SecurityIcon } from '../../assets/icons/securityIcon.svg'
import { ReactComponent as TicketIcon } from '../../assets/icons/ticketIcon.svg'
import { ReactComponent as TickIcon } from '../../assets/icons/tickIcon.svg'
import { ReactComponent as RefreshPrevIcon } from '../../assets/icons/refreshPrevIcon.svg'
import { ReactComponent as RefreshNextIcon } from '../../assets/icons/refreshNextIcon.svg'
import { ReactComponent as ClockIcon } from '../../assets/icons/clockIcon.svg'
import { ReactComponent as RoundIcon } from '../../assets/icons/roundIcon.svg'
import { ReactComponent as UserIcon } from '../../assets/icons/userIcon.svg'
import { ReactComponent as GroupIcon } from '../../assets/icons/groupIcon.svg'
import { ReactComponent as FlashIcon } from '../../assets/icons/flashIcon.svg'

import styles from "./ProducersPage.module.sass";

export const ProducersPage = makeApp(() => {
  const [info] = infoStorage.useState();

  return (
    <div className={styles.container}>
      <div className={styles.configuration}>
        <h3 className={styles.sectionName}>configuration</h3>

        <div className={styles.stats}>
          <div className={styles.statItem}>
            <h4 className={styles.statTitle}>Network Usage</h4>

            <div className={styles.statContent}>
              <div className={styles.stat}>
                <div className={styles.iconWrap}><RAMIcon className={styles.icon}/></div>

                <div className={styles.statInfo}>
                  <p className={styles.statText}>ram_fee:</p>
                  <p className={styles.statText}>{info.network_config.networkfee?.ram ?? 0}</p>
                </div>
              </div>

              <div className={styles.stat}>
                <div className={styles.iconWrap}><RAMIcon className={styles.icon}/></div>

                <div className={styles.statInfo}>
                  <p className={styles.statText}>cpu_fee:</p>
                  <p className={styles.statText}>{info.network_config.networkfee?.cpu ?? 0}</p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.statItem}>
            <h4 className={styles.statTitle}>BP Join</h4>

            <div className={styles.statContent}>
              <div className={styles.stat}>
                <div className={styles.iconWrap}><SecurityIcon className={styles.icon}/></div>

                <div className={styles.statInfo}>
                  <p className={styles.statText}>onblock:</p>
                  <p className={styles.statText}>{info.network_config.payproduce?.onblock ?? 0}</p>
                </div>
              </div>

              <div className={styles.stat}>
                <div className={styles.iconWrap}><TicketIcon className={styles.icon}/></div>

                <div className={styles.statInfo}>
                  <p className={styles.statText}>{info.network_config.percenthold?.percent ?? 0}% gf.hold</p>
                </div>
              </div>

              <div className={styles.stat}>
                <div className={styles.iconWrap}><TickIcon className={styles.icon}/></div>

                <div className={styles.statInfo}>
                  <p className={styles.statText}>approved:</p>
                  <p className={styles.statText}>{info.network_config.payproduce?.approved ?? 0}</p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.statItem}>
            <h4 className={styles.statTitle}>Updates</h4>

            <div className={styles.statContent}>
              <div className={styles.stat}>
                <div className={styles.iconWrap}><RefreshPrevIcon className={styles.icon}/></div>

                <div className={styles.statInfo}>
                  <p className={styles.statText}>prev up:</p>
                  <p className={styles.statText}>{info.network_config.payproduce?.last_update ?? 0} blk</p>
                </div>
              </div>

              <div className={styles.stat}>
                <div className={styles.iconWrap}><RefreshNextIcon className={styles.icon}/></div>

                <div className={styles.statInfo}>
                  <p className={styles.statText}>next up:</p>
                  <p className={styles.statText}>{info.network_config.payproduce?.next_update ?? 0} blk</p>
                </div>
              </div>

              <div className={styles.stat}>
                <div className={styles.iconWrap}><ClockIcon className={styles.icon}/></div>

                <div className={styles.statInfo}>
                  <p className={styles.statText}>period:</p>
                  <p className={styles.statText}>{info.network_config.payproduce?.period ?? 0} blocks</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.blocks}>
          <div className={styles.blockItem}>
            <div className={styles.iconWrap}><RoundIcon className={styles.icon}/></div>

            <div className={styles.blockText}>
              <p className={styles.blockTitle}>round:</p>
              <p className={styles.blockValue}>{info.network_config.rndproduce?.round_id ?? 0}</p>
            </div>
          </div>

          <div className={styles.blockItem}>
            <div className={styles.iconWrap}><UserIcon className={styles.icon}/></div>

            <div className={styles.blockText}>
              <p className={styles.blockTitle}>BPS:</p>
              <p className={styles.blockValue}>{info.producers.length ?? 0}</p>
            </div>
          </div>

          <div className={styles.blockItem}>
            <div className={styles.iconWrap}><GroupIcon className={styles.icon}/></div>

            <div className={styles.blockText}>
              <p className={styles.blockTitle}>BPS MAX:</p>
              <p className={styles.blockValue}>{info.network_config.rndproduce?.join_bp_by_round ?? 0}</p>
            </div>
          </div>

          <div className={styles.blockItem}>
            <div className={styles.iconWrap}><FlashIcon className={styles.icon}/></div>

            <div className={styles.blockText}>
              <p className={styles.blockTitle}>Max skip rounds:</p>
              <p className={styles.blockValue}>{info.network_config.rndproduce?.skip_round_to_unactive ?? 0}</p>
            </div>
          </div>
        </div>
      </div>

      <Producers/>
    </div>
  )
});
