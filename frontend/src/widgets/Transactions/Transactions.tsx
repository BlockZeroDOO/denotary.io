import { forwardRef } from "react";
import { useLocation } from "react-router-dom";

import { clsx } from "../../library";
import { infoStorage } from "storage/info";
import { Block, Tag, TagColor } from "../../components";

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
    const [info] = infoStorage.useState();

    const location = useLocation()

    const isTransactionsPage = location.pathname === '/transactions'

    return (
      <Block ref={ref} {...props}>
        <div className={styles.titleBox}>
          <h3 className={styles.title}>Transactions</h3>

          {!isTransactionsPage && <a className={styles.link} href={'/transactions'}>View All</a>}
        </div>

        {info.transactions &&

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
