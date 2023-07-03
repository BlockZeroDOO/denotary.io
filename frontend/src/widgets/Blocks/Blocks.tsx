import { forwardRef } from "react";
import { useNavigate } from "react-router-dom";

import { Block } from "components";
import { clsx } from "library/clsx";
import { infoStorage } from "storage/info";
import { formatter } from "utils";
import { ReactComponent as BlockIcon } from "../../assets/icons/blockIcon.svg";
import { ReactComponent as CalendarIcon } from "../../assets/icons/calendarIcon.svg";

import styles from "./Blocks.module.sass";

export type TBlockProps = TForwardProps<{}, 'div', 'children' | 'title'>;

export const Blocks = forwardRef<HTMLDivElement, TBlockProps>(
  (
    { ...props },
    ref
  ) => {
    const info = [
      {
        block_num: 793283,
        id: "000c1ac3f5b3769700196d2e9fee2fa7407441df08ff96d0ba0a4d2e9ea33096",
        producer: "newchainooo1",
        timestamp: "2023-07-03T11:13:15.000",
        transactions: 0
      }]

    //const [info] = infoStorage.useState();
    const navigate = useNavigate();

    // const leftSlice = info.blocks.slice(0, 4)
    // const rightSlice = info.blocks.slice(4, 8)

    const leftSlice = info.slice(0, 4)
    const rightSlice = info.slice(4, 8)

    return (
      <Block ref={ref} title={'Blocks'} {...props}>
        <div className={styles.container}>
          <div className={styles.block}>
            {leftSlice.map((block) => (
              <div className={styles.child}>
                <div className={styles.content}>
                  <a className={clsx(styles.link)} onClick={() => navigate(`/block/${block.block_num}`)}>
                    <span className={styles.iconBox}><span className={styles.blockIcon}><BlockIcon/></span></span>
                    <span>{block.block_num}</span>
                  </a>
                  <p className={styles.transaction}>{block.transactions} Transactions</p>
                  <p className={styles.producer}>Producer:<a className={styles.producerName}>{block.producer}</a></p>
                </div>

                <div className={styles.date}>{formatter(block.timestamp)}</div>
                <span className={styles.calendarIcon}><CalendarIcon/></span>
              </div>
            ))}
          </div>

          <div className={styles.block}>
            {rightSlice.map((block) => (
              <div className={styles.child}>
                <div className={styles.content}>
                  <a className={clsx(styles.link)} onClick={() => navigate(`/block/${block.block_num}`)}>
                    <span className={styles.iconBox}><span className={styles.blockIcon}><BlockIcon/></span></span>
                    <span>{block.block_num}</span>
                  </a>
                  <p className={styles.transaction}>{block.transactions} Transactions</p>
                  <p className={styles.producer}>Producer:<a className={styles.producerName}>{block.producer}</a></p>
                </div>
                <div className={styles.date}>{formatter(block.timestamp)}</div>
                <span className={styles.calendarIcon}><CalendarIcon/></span>
              </div>
            ))}
          </div>
        </div>
      </Block>
    );
  }
);
