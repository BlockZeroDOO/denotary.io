import { Block } from "components/Block";
import { Card } from "components/Card";
import { clsx } from "library/clsx";
import { forwardRef } from "react";
import { useNavigate } from "react-router-dom";
import { infoStorage } from "storage/info";
import { formatter } from "utils";

import styles from "./Blocks.module.sass";
import { ReactComponent as IconBox } from "./img/iconBox.svg";

export type TBlockProps = TForwardProps<{

}, 'div', 'children' | 'title'>;

export const Blocks = forwardRef<HTMLDivElement, TBlockProps>(
  (
    { ...props },
    ref
  ) => {
    const [info] = infoStorage.useState();
    const navigate = useNavigate();

    return (
      <Block ref={ref} title={'Blocks'} {...props}>
        <div className={styles.grid}>
          {info.blocks.map((block, i) => (
            <Card key={block.id} className={styles.child}>
              <a className={clsx(styles.row, styles.link)} onClick={() => navigate(`/block/${block.block_num}`)} >
                <IconBox />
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