import { forwardRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { Block } from "components";
import { infoStorage } from "storage/info";
import { ReactComponent as BlockIcon } from "../../assets/icons/blockIcon.svg";
import { ReactComponent as CalendarIcon } from "../../assets/icons/calendarIcon.svg";
import { clsx, formatDate } from "../../library";

import styles from "./Blocks.module.sass";
import { formatDateCatchError } from "../../library/formatDate";

export type TBlockProps = TForwardProps<{
  limit?: number
}, 'div', 'children' | 'title'>;

export const Blocks = forwardRef<HTMLDivElement, TBlockProps>(
  (
    {
      limit,
      ...props
    },
    ref
  ) => {
    const [info] = infoStorage.useState();
    const navigate = useNavigate();
    const location = useLocation()

    const isBlocksPage = location.pathname === '/blocks'

    return (
      <Block ref={ref} {...props}>
        <div className={styles.titleBox}>
          <h3 className={styles.title}>Blocks</h3>
          {!isBlocksPage && <a className={styles.link} onClick={() => navigate('/blocks')}>View All</a>}
        </div>

        <div className={styles.container}>
          {(limit ? info.blocks.slice(0, limit) : info.blocks).map((block) => (
            <div key={block.id} className={styles.child}>

              <div className={styles.content}>
                <a className={clsx(styles.link)} onClick={() => navigate(`/block/${block.block_num}`)}>
                  <span className={styles.iconBox}><span className={styles.blockIcon}><BlockIcon/></span></span>
                  <span>{block.block_num}</span>
                </a>
                <p className={styles.transaction}>{block.transactions} Transactions</p>
                <p className={styles.producer}>Producer:<a className={styles.producerName}>{block.producer}</a></p>
              </div>

              <span className={styles.calendarIcon}><CalendarIcon/></span>
              <div className={styles.date}>{formatDateCatchError(block.timestamp, 'dd.MM.yyyy H:mm', info)}</div>
            </div>
          ))}
        </div>
      </Block>
    );
  }
);
