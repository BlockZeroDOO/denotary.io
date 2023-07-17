import { forwardRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { clsx } from "library/clsx";
import { infoStorage } from "storage/info";
import { Block, Tag } from "../../components";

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
    const navigate = useNavigate();
    const location = useLocation()

    const isTransactionsPage = location.pathname === '/transactions'

    return (
      <Block ref={ref} {...props}>
        <div className={styles.titleBox}>
          <h3 className={styles.title}>Transactions</h3>
          {!isTransactionsPage && <a className={styles.link} onClick={() => navigate('/transactions')}>View All</a>}
        </div>

        <div className={styles.container}>

          {(limit ? info.transactions.slice(0, limit) : info.transactions).map(e => ({
            name: e.trx?.id ?? '',
            action: e.trx?.transaction?.actions?.[0]?.name ?? 'unknow',
            data: e.trx?.transaction?.actions?.[0]?.data ?? {}
          })).map((item) => (
            <div key={item.name} className={styles.child}>
              <div className={clsx(styles.item, styles.name)}>
                <span className={styles.title}>Name</span>
                <span className={styles.link} onClick={() => navigate(`/transaction/${item.name}`)}
                      style={{ textOverflow: 'ellipsis', overflow: 'hidden' }}>{item.name}</span>
              </div>

              <div className={styles.item}>
                <span className={styles.title}>Action Name</span>
                <span data-status>
                {/*<b className={clsx(styles.status, styles[item.action])}>*/}
                  {/*  {item.action}*/}
                  {/*</b>*/}
                  <Tag color='red' value={item.action}/>
              </span>
              </div>

              <div className={styles.item}>
                <span className={styles.title}>Data</span>
                <span className={styles.data}>{JSON.stringify(item.data)}</span>
              </div>

            </div>
          ))}

        </div>
      </Block>
    );
  }
);
