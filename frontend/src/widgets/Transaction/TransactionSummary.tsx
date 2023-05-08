import { ITransaction } from "api/getTransaction";
import { Block } from "components/Block";
import { Card } from "components/Card";
import { makeTable } from "components/Table";
import { FC, ReactNode } from "react";
import { formatter } from "utils";

import styles from "./Transaction.module.sass";

export const SummaryTable = makeTable<{ key: string, value: ReactNode; }>([
  {
    className: styles.keyrow,
    value: e => e.key
  },
  {
    value: e => e.value
  }
]);

export const TransactionSummary: FC<{ transaction: ITransaction; }> = ({ transaction }) => {
  return (
    <Block title="TX" subTitle={transaction.trx_id}>
      <Card overflow={{ x: 'auto' }}>
        <SummaryTable items={[
          { key: 'Block Number', value: <>{transaction.lib}</> },
          { key: 'Produced by', value: <>{transaction.actions[0]?.producer}</> },
          { key: 'Hash', value: <>{transaction.trx_id}</> },
          { key: 'Block Time', value: <>{formatter(transaction.actions[0]?.timestamp)}</> },
          { key: 'Actions', value: <>{transaction.actions.length}</> },
          { key: 'Net', value: <>{transaction.actions[0].net_usage_words}</> },
          { key: 'CPU', value: <>{transaction.actions[0].cpu_usage_us}</> }
        ]} />
      </Card>
    </Block>
  );
};