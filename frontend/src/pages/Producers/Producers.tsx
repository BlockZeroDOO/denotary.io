import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Producers } from "widgets";
import { RootState, setInfo } from "store";
import { getInfo } from "api";
import { ReactComponent as RAMIcon } from 'icons/RAMIcon.svg'
import { ReactComponent as SecurityIcon } from 'icons/securityIcon.svg'
import { ReactComponent as TicketIcon } from 'icons/ticketIcon.svg'
import { ReactComponent as TickIcon } from 'icons/tickIcon.svg'
import { ReactComponent as RefreshPrevIcon } from 'icons/refreshPrevIcon.svg'
import { ReactComponent as RefreshNextIcon } from 'icons/refreshNextIcon.svg'
import { ReactComponent as ClockIcon } from 'icons/clockIcon.svg'
import { ReactComponent as RoundIcon } from 'icons/roundIcon.svg'
import { ReactComponent as UserIcon } from 'icons/userIcon.svg'
import { ReactComponent as GroupIcon } from 'icons/groupIcon.svg'
import { ReactComponent as FlashIcon } from 'icons/flashIcon.svg'

import styles from "./ProducersPage.module.sass";

export const ProducersPage = () => {
  const info = useSelector((state: RootState) => state.info.info)
  const dispatch = useDispatch()

  const getInfoData = async () => {
    await getInfo()
      .then((response) => {
        dispatch(setInfo(response))
      })
  }

  useEffect(() => {
    const interval = setInterval(getInfoData, 1000)

    return () => clearInterval(interval)
  }, [])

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
                  <p className={styles.statText}>Ram fee:</p>
                  <p className={styles.statText}>{info?.network_config?.networkfee?.ram ?? 0}</p>
                </div>
              </div>

              <div className={styles.stat}>
                <div className={styles.iconWrap}><RAMIcon className={styles.icon}/></div>

                <div className={styles.statInfo}>
                  <p className={styles.statText}>CPU fee:</p>
                  <p className={styles.statText}>{info?.network_config?.networkfee?.cpu ?? 0}</p>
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
                  <p className={styles.statText}>by block:</p>
                  <p className={styles.statText}>{info?.network_config?.payproduce?.onblock ?? 0}</p>
                </div>
              </div>

              <div className={styles.stat}>
                <div className={styles.iconWrap}><TicketIcon className={styles.icon}/></div>

                <div className={styles.statInfo}>
                  <p className={styles.statText}>{info?.network_config?.percenthold?.percent ?? 0}% gf.hold</p>
                </div>
              </div>

              <div className={styles.stat}>
                <div className={styles.iconWrap}><TickIcon className={styles.icon}/></div>

                <div className={styles.statInfo}>
                  <p className={styles.statText}>Approved:</p>
                  <p className={styles.statText}>{info?.network_config?.payproduce?.approved ?? 0}</p>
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
                  <p className={styles.statText}>Prev UP:</p>
                  <p className={styles.statText}>{info?.network_config?.payproduce?.last_update ?? 0} blk</p>
                </div>
              </div>

              <div className={styles.stat}>
                <div className={styles.iconWrap}><RefreshNextIcon className={styles.icon}/></div>

                <div className={styles.statInfo}>
                  <p className={styles.statText}>Next UP:</p>
                  <p className={styles.statText}>{info?.network_config?.payproduce?.next_update ?? 0} blk</p>
                </div>
              </div>

              <div className={styles.stat}>
                <div className={styles.iconWrap}><ClockIcon className={styles.icon}/></div>

                <div className={styles.statInfo}>
                  <p className={styles.statText}>Period:</p>
                  <p className={styles.statText}>{info?.network_config?.payproduce?.period ?? 0} blocks</p>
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
              <p className={styles.blockValue}>{info?.network_config?.rndproduce?.round_id ?? 0}</p>
            </div>
          </div>

          <div className={styles.blockItem}>
            <div className={styles.iconWrap}><UserIcon className={styles.icon}/></div>

            <div className={styles.blockText}>
              <p className={styles.blockTitle}>BPS:</p>
              <p className={styles.blockValue}>{info?.producers?.length ?? 0}</p>
            </div>
          </div>

          <div className={styles.blockItem}>
            <div className={styles.iconWrap}><GroupIcon className={styles.icon}/></div>

            <div className={styles.blockText}>
              <p className={styles.blockTitle}>BPS MAX:</p>
              <p className={styles.blockValue}>{info?.network_config?.rndproduce?.join_bp_by_round ?? 0}</p>
            </div>
          </div>

          <div className={styles.blockItem}>
            <div className={styles.iconWrap}><FlashIcon className={styles.icon}/></div>

            <div className={styles.blockText}>
              <p className={styles.blockTitle}>Max skip rounds:</p>
              <p className={styles.blockValue}>{info?.network_config?.rndproduce?.skip_round_to_unactive ?? 0}</p>
            </div>
          </div>
        </div>
      </div>

      <Producers/>
    </div>
  )
}
