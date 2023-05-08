import { ITransaction } from "api/getTransaction";
import { Block } from "components/Block";
import { Card } from "components/Card";
import { ObjectViewer } from "components/Object";
import { makeTable } from "components/Table";
import { createElement, FC, Fragment } from "react";

import styles from "./Transaction.module.sass";

export const ActionsTable = makeTable<ITransaction['actions'][0]>([
  {
    head: () => 'Action',
    value: (v) => <span className={styles.span}>{v.act.name}</span>
  },
  {
    head: () => 'Account',
    value: (v) => v.act.account
  },
  {
    head: () => 'Executor',
    value: (v) => v.act.authorization[0]?.actor
  },
  {
    head: () => 'Data',
    className: styles.datarow,
    value: (v) => <ObjectViewer data={v.act.data} />
  },
  {
    head: () => 'Notify',
    value: (v) => createElement(Fragment, {}, ...v.notified.map(n => <span className={styles.span}>{n}</span>))
  }
]);

export const TransactionActions: FC<{ transaction: ITransaction; }> = ({ transaction }) => {

  return (
    <>
      <Block title="Actions">
        <Card className={styles.table}>
          <ActionsTable items={transaction.actions} />
        </Card>
      </Block>
    </>
  );
};