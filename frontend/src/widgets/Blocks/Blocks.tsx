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
    const [info] = infoStorage.useState();
    const navigate = useNavigate();

    const leftSlice = info.blocks.slice(0, 4)
    const rightSlice = info.blocks.slice(4, 8)

    return (
      <Block ref={ref} title={'Blocks'} {...props}>
        <div className={styles.container}>
          {leftSlice.map((block) => (
            <div className={styles.child}>

              <div className={styles.content}>

                {/*<div className={styles.rowUp}>*/}

                <a className={clsx(styles.link)} onClick={() => navigate(`/block/${block.block_num}`)}>
                  <span className={styles.iconBox}><span className={styles.blockIcon}><BlockIcon/></span></span>
                  <span>{block.block_num}</span>
                </a>
                <p className={styles.transaction}>{block.transactions} Transactions</p>

                {/*</div>*/}

                <p className={styles.producer}>Producer:<a className={styles.producerName}>{block.producer}</a></p>

              </div>
              <div className={styles.date}>{formatter(block.timestamp)}</div>
              <span className={styles.calendarIcon}><CalendarIcon/></span>
            </div>
          ))}

          {rightSlice.map((block) => (
            <div className={styles.child}>

              <div className={styles.content}>

                <div className={styles.rowUp}>

                  <a className={clsx(styles.link)} onClick={() => navigate(`/block/${block.block_num}`)}>
                    <span className={styles.iconBox}><span className={styles.blockIcon}><BlockIcon/></span></span>
                    <span>{block.block_num}</span>
                  </a>
                  <p className={styles.transaction}>{block.transactions} Transactions</p>

                </div>

                <p className={styles.producer}>Producer:<a className={styles.producerName}>{block.producer}</a></p>

              </div>
              {/*<p>{formatter(block.timestamp)}</p>*/}
              <span className={styles.calendarIcon}><CalendarIcon/></span>
            </div>
          ))}

        </div>
      </Block>




      // <Block ref={ref} title={'Blocks'} {...props}>
      //   <div className={styles.container}>
      //     {info.blocks.map((block, i) => (
      //       <Card className={styles.child}>
      //         <a className={clsx(styles.row, styles.link)} onClick={() => navigate(`/block/${block.block_num}`)}>
      //           <IconBox/>
      //           <span>{block.block_num}</span>
      //         </a>
      //         <div className={clsx(styles.row, styles.content)}>
      //           <p className={styles.count}>{block.transactions} Transactions</p>
      //           <p>Producer: <a className={styles.link}>{block.producer}</a></p>
      //           <p className={styles.date}>{formatter(block.timestamp)}</p>
      //         </div>
      //       </Card>
      //     ))}
      //   </div>
      // </Block>
    );
  }
);
