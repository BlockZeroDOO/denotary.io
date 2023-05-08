import { Block } from "components/Block";
import { Card } from "components/Card";
import { clsx } from "library/clsx";
import { forwardRef } from "react";
import { useNavigate } from "react-router-dom";
import { infoStorage } from "storage/info";

import styles from "./Transactions.module.sass";

export type TTransactionsProps = TForwardProps<{

}, 'div', 'title' | 'children'>;

export const Transactions = forwardRef<HTMLDivElement, TTransactionsProps>(
  (
    { ...props },
    ref
  ) => {
    const [info] = infoStorage.useState();
    const navigate = useNavigate();

    return (
      <Block ref={ref} title="Transactions" {...props}>
        <div className={styles.grid}>
          {info.transactions.slice(0, 16).map(e => ({
            name: e.trx?.id ?? '',
            action: e.trx?.transaction?.actions?.[0]?.name ?? 'unknow',
            data: e.trx?.transaction?.actions?.[0]?.data ?? {}
          })).map((item, i) => (
            <Card key={item.name} className={styles.child}>
              <span>Name</span>
              <span data-click onClick={() => navigate(`/transaction/${item.name}`)}>{item.name}</span>

              <span>Action Name</span>
              <span data-status>
                <b className={clsx(styles.status, styles[item.action])}>
                  {item.action}
                </b>
              </span>

              <span>Data</span>
              <span>{JSON.stringify(item.data)}</span>
            </Card>
          ))}
        </div>
      </Block>
    );
  }
);