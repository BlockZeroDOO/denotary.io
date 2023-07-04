import { forwardRef } from "react";
import { useNavigate } from "react-router-dom";
import { format } from 'date-fns'

import { Block } from "components";
import { clsx } from "library/clsx";
import { infoStorage } from "storage/info";
import { ReactComponent as BlockIcon } from "../../assets/icons/blockIcon.svg";
import { ReactComponent as CalendarIcon } from "../../assets/icons/calendarIcon.svg";

import styles from "./Blocks.module.sass";

export type TBlockProps = TForwardProps<{}, 'div', 'children' | 'title'>;

const formatDate = (date: string) => {
  const newDate = new Date(`${date}Z`)

  try {
    return format(newDate, 'dd.MM.yyyy H:mm')
  } catch (e) {
    console.log(e, date)
  }
}

export const Blocks = forwardRef<HTMLDivElement, TBlockProps>(
  (
    { ...props },
    ref
  ) => {
    const [info] = infoStorage.useState();
    const navigate = useNavigate();

    const leftSlice = info.blocks.slice(0, 4)
    const rightSlice = info.blocks.slice(4, 8)

    return (
      <Block ref={ref} title={'Blocks'} {...props}>
        <div className={styles.container}>
          <div className={styles.block}>
            {leftSlice.map((block) => (
              <div key={block.id} className={styles.child}>
                {/*{console.log(block.timestamp)}*/}
                <div className={styles.content}>
                  <a className={clsx(styles.link)} onClick={() => navigate(`/block/${block.block_num}`)}>
                    <span className={styles.iconBox}><span className={styles.blockIcon}><BlockIcon/></span></span>
                    <span>{block.block_num}</span>
                  </a>
                  <p className={styles.transaction}>{block.transactions} Transactions</p>
                  <p className={styles.producer}>Producer:<a className={styles.producerName}>{block.producer}</a></p>
                </div>

                <span className={styles.calendarIcon}><CalendarIcon/></span>
                <div className={styles.date}>{formatDate(block.timestamp)}</div>
              </div>
            ))}
          </div>

          <div className={styles.block}>
            {rightSlice.map((block) => (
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
                <div className={styles.date}>{formatDate(block.timestamp)}</div>
              </div>
            ))}
          </div>
        </div>
      </Block>
    );
  }
);
