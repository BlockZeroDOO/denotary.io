import { Block } from "components/Block";
import { Card } from "components/Card";
import { clsx } from "library/clsx";
import { FDate } from "library/FDate";
import { forwardRef } from "react";
import { infoStorage } from "storage/info";

import styles from "./Blocks.module.sass";
import iconBox from "./img/iconBox.svg";

export type TBlockProps = TForwardProps<{

}, 'div', 'children' | 'title'>;

const formatter = FDate.makeFormatter(import.meta.env.REACT_APP_DATE_FORMAT ?? 'YYYY-MM-DD hh:mm');

export const Blocks = forwardRef<HTMLDivElement, TBlockProps>(
  (
    { ...props },
    ref
  ) => {
    const [info] = infoStorage.useState();

    return (
      <Block ref={ref} title={'Blocks'} {...props}>
        <div className={styles.grid}>
          {info.blocks.map((block, i) => (
            <Card key={block.id} className={styles.child}>
              <a className={clsx(styles.row, styles.link)} >
                <img src={iconBox} />
                <span>{block.block_num}</span>
              </a>
              <div className={clsx(styles.row, styles.content)}>
                <p className={styles.count}>{block.transactions} Transactions</p>
                <p>Producer: <a className={styles.link}>{block.producer}</a></p>
                <p className={styles.date}>{formatter(block.timestamp)}</p>
              </div>
            </Card>
          ))}
        </div>
      </Block>
    );
  }
);