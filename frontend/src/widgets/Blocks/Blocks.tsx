import { forwardRef } from "react";
import { useLocation } from "react-router-dom";

import { Block } from "components";
import { infoStorage } from "storage/info";
import { ReactComponent as BlockIcon } from "../../assets/icons/blockIcon.svg";
import { ReactComponent as CalendarIcon } from "../../assets/icons/calendarIcon.svg";
import { clsx, formatDate } from "../../library";

import styles from "./Blocks.module.sass";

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

    const location = useLocation()

    const isBlocksPage = location.pathname === '/blocks'

    return (
      <Block ref={ref} {...props}>
        <div className={styles.titleBox}>
          <h3 className={styles.title}>Blocks</h3>

          {!isBlocksPage && <a className={styles.linkView} href={'/blocks'}>View All</a>}
        </div>

        {info.blocks &&
            <div className={styles.container}>

              {(limit ? info.blocks.slice(0, limit) : info.blocks).map((block, index) => (
                <div key={index} className={styles.child}>

                  <div className={styles.content}>
                    <a className={clsx(styles.link)} href={`/block/${block.block_num}`}>
                  <span className={styles.iconBox}>
                    <span className={styles.blockIcon}><BlockIcon/></span>
                  </span>
                      <span>{block.block_num}</span>
                    </a>

                    <p className={styles.transaction}>{block.transactions} Transactions</p>
                    <p className={styles.producer}>
                      Producer:
                      <a
                        href={`/account/${block.producer}/`}
                        className={styles.producerName}
                      >
                        {block.producer}
                      </a>
                    </p>
                  </div>

                  <span className={styles.calendarIcon}><CalendarIcon/></span>
                  <div className={styles.date}>{formatDate(block.timestamp, 'dd.MM.yyyy H:mm')}</div>
                </div>
              ))}
            </div>
        }
      </Block>
    );
  }
);
