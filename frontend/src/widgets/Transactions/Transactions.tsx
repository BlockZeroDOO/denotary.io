import { forwardRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import { clsx } from "library";
import { RootState } from "store";
import { Block, Tag, TagColor } from "components";

import styles from "./Transactions.module.sass";

export type TTransactionsProps = TForwardProps<{
  limit?: number
}, 'div', 'title' | 'children'>;

export const Transactions = forwardRef<HTMLDivElement, TTransactionsProps>(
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

    const isTransactionsPage = location.pathname === '/transactions'

    return (
      <Block ref={ref} {...props}>
        <div className={styles.titleBox}>
          <h3 className={styles.title}>Transactions</h3>

          {!isTransactionsPage
            &&
              <a
                  className={styles.link}
                  href={'/transactions'}
                  onClick={(event) => {
                    event.preventDefault()
                    navigate('/transactions')
                    window.scrollTo(0, 0)
                  }}
              >
                  View All
              </a>
          }
        </div>

        {info?.transactions &&

            <div className={styles.container}>

              {(limit ? info.transactions.slice(0, limit) : info.transactions).map(e => ({
                name: e.trx?.id ?? '',
                action: e.trx?.transaction?.actions?.[0]?.name ?? 'unknow',
                data: e.trx?.transaction?.actions?.[0]?.data ?? {}
              })).map((item) => (
                <div key={item.name} className={styles.child}>

                  <div className={clsx(styles.item, styles.name)}>
                    <span className={styles.title}>Name</span>
                    <a
                      href={`/transaction/${item.name}`}
                      onClick={(event) => {
                        event.preventDefault()
                        navigate(`/transaction/${item.name}`)
                        window.scrollTo(0, 0)
                      }}
                      className={styles.link}
                    >
                      {item.name}
                    </a>
                  </div>

                  <div className={styles.item}>
                    <span className={styles.title}>Action Name</span>
                    <span data-status>
                  <Tag color={TagColor.Red} value={item.action}/>
              </span>
                  </div>

                  <div className={styles.item}>
                    <span className={styles.title}>Data</span>
                    <span className={styles.data}>{JSON.stringify(item.data)}</span>
                  </div>

                </div>
              ))}

            </div>
        }
      </Block>
    );
  }
);
