import { forwardRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import { Block } from "components";
import { clsx, formatDate } from "library";
import { RootState } from "store";
import { ReactComponent as BlockIcon } from "icons/blockIcon.svg";
import { ReactComponent as CalendarIcon } from "icons/calendarIcon.svg";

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
    const info = useSelector((state: RootState) => state.info.info)

    const location = useLocation()
    const navigate = useNavigate()

    const isBlocksPage = location.pathname === '/blocks'

    return (
      <Block ref={ref} {...props}>
        <div className={styles.titleBox}>
          <h3 className={styles.title}>Blocks</h3>

          {!isBlocksPage
            &&
              <a
                  className={styles.linkView}
                  href={'/blocks'}
                  onClick={(event) => {
                    event.preventDefault()
                    navigate('/blocks')
                    window.scrollTo(0, 0)
                  }}
              >
                  View All
              </a>}
        </div>

        {info?.blocks &&
            <div className={styles.container}>

              {(limit ? info.blocks.slice(0, limit) : info.blocks).map((block, index) => (
                <div key={index} className={styles.child}>

                  <div className={styles.content}>
                    <a
                      className={clsx(styles.link)}
                      href={`/block/${block.block_num}`}
                      onClick={(event) => {
                        event.preventDefault()
                        navigate(`/block/${block.block_num}`)
                        window.scrollTo(0, 0)
                      }}
                    >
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
                        onClick={(event) => {
                          event.preventDefault()
                          navigate(`/account/${block.producer}/`)
                          window.scrollTo(0, 0)
                        }}
                        style={{ color: 'var(--activeColor)' }}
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
