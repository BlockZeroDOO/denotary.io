import { getTransaction, ITransaction } from "api/getTransaction";
import { makeApp } from "App";
import { Block } from "components/Block";
import { Card } from "components/Card";
import { ObjectViewer } from "components/Object";
import { makeTable } from "components/Table";
import { useAsync } from "hooks/useAsync";
import { createElement, Fragment, ReactNode } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { formatter } from "utils";

import styles from "./Transaction.module.sass";

const SummaryTable = makeTable<{ key: string, value: ReactNode; }>([
  {
    className: styles.keyrow,
    value: e => e.key
  },
  {
    className: styles.datarow,
    value: e => e.value
  }
]);

const ActionsTable = makeTable<ITransaction['actions'][0]>([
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
    value: (v) => createElement(Fragment, {}, ...(v.notified?.map(n => <span className={styles.span}>{n}</span>) ?? []))
  }
]);

export const TransactionPage = makeApp(
  () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [transaction, isLoading, error] = useAsync(async () => (
      id ? getTransaction(id) : null
    ), [id]);

    if (isLoading) {
      return (
        <Block title="Loading...">
          Data loading now
        </Block>
      );
    }

    if (!transaction) {
      return (
        <Block title="Error">
          Empty loading data
        </Block>
      );
    }

    if (error)
      return (
        <Block title="Error">
          Unknow server error
        </Block>
      );

    return (
      <>
        <Block title="TX" subTitle={transaction.trx_id}>
          <Card overflow={{ x: 'auto' }}>
            <SummaryTable items={[
              {
                key: 'Block Number', value: (
                  <span>
                    <a data-link onClick={() => navigate(`/block/${transaction.actions[0]?.block_num}`)}>
                      {transaction.actions[0]?.block_num}
                    </a>
                  </span>
                )
              },
              { key: 'Produced by', value: <>{transaction.actions[0]?.producer}</> },
              { key: 'Hash', value: <>{transaction.trx_id}</> },
              { key: 'Block Time', value: <>{formatter(transaction.actions[0]?.timestamp)}</> },
              { key: 'Actions', value: <>{transaction.actions.length}</> },
              { key: 'Net', value: <>{transaction.actions[0].net_usage_words}</> },
              { key: 'CPU', value: <>{transaction.actions[0].cpu_usage_us}</> }
            ]} />
          </Card>
        </Block>

        <Block title="Actions">
          <Card overflow={{ x: 'auto' }}>
            <ActionsTable items={transaction.actions} />
          </Card>
        </Block>

        <Block title="TX Raw Data">
          <Card overflow={{ x: 'auto' }}>
            <ObjectViewer defaultOpen='open' data={transaction} />
          </Card>
        </Block>
      </>
    );
  }
);