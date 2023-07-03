import { forwardRef } from "react";
import { useNavigate } from "react-router-dom";

import { clsx } from "library/clsx";
import { infoStorage } from "storage/info";
import { Block } from "../../components";

import styles from "./Transactions.module.sass";

export type TTransactionsProps = TForwardProps<{}, 'div', 'title' | 'children'>;

export const Transactions = forwardRef<HTMLDivElement, TTransactionsProps>(
  (
    { ...props },
    ref
  ) => {
    const [info] = infoStorage.useState();
    const navigate = useNavigate();

    const leftSlice = info.transactions.slice(0, 5)
    const rightSlice = info.transactions.slice(4, 8)

    return (
      <Block ref={ref} title="Transactions" {...props}>
        <div className={styles.container}>

          <div className={styles.block}>
            {leftSlice.map(e => ({
              name: e.trx?.id ?? '',
              action: e.trx?.transaction?.actions?.[0]?.name ?? 'unknow',
              data: e.trx?.transaction?.actions?.[0]?.data ?? {}
            })).map((item) => (
              <div key={item.name} className={styles.child}>

                <div className={clsx(styles.item, styles.name)}>
                  <span className={styles.title}>Name</span>
                  <span data-click onClick={() => navigate(`/transaction/${item.name}`)}
                        style={{ textOverflow: 'ellipsis', overflow: 'hidden' }}>{item.name}</span>
                </div>

                <div className={styles.item}>
                  <span className={styles.title}>Action Nameame</span>
                  <span data-status>
                <b className={clsx(styles.status, styles[item.action])}>
                  {item.action}
                </b>
              </span>
                </div>

                <div className={styles.item}>
                  <span className={styles.title}>Data</span>
                  <span className={styles.data}>{JSON.stringify(item.data)}</span>
                </div>

              </div>
            ))}
          </div>

          <div className={styles.block}>
            {rightSlice.map(e => ({
              name: e.trx?.id ?? '',
              action: e.trx?.transaction?.actions?.[0]?.name ?? 'unknow',
              data: e.trx?.transaction?.actions?.[0]?.data ?? {}
            })).map((item) => (
              <div key={item.name} className={styles.child}>

                <div className={clsx(styles.item, styles.name)}>
                  <span className={styles.title}>Name</span>
                  <span data-click onClick={() => navigate(`/transaction/${item.name}`)}
                        style={{ textOverflow: 'ellipsis', overflow: 'hidden' }}>{item.name}</span>
                </div>

                <div className={styles.item}>
                  <span className={styles.title}>Action Nameame</span>
                  <span data-status>
                <b className={clsx(styles.status, styles[item.action])}>
                  {item.action}
                </b>
              </span>
                </div>

                <div className={styles.item}>
                  <span className={styles.title}>Data</span>
                  <span className={styles.data}>{JSON.stringify(item.data)}</span>
                </div>

              </div>
            ))}
          </div>

        </div>
      </Block>
    );
  }
);
