import { createElement, Fragment, useEffect } from "react";
import { useParams } from "react-router-dom";

import { getTransaction, ITransaction } from "api";
import { makeApp } from "App";
import { useAsync } from "hooks";
import { Block, Card, makeTable, ObjectViewer, Tag, TagColor } from "components";
import { formatDate } from "library";

import styles from "./Transaction.module.sass";

const ActionsTable = makeTable<ITransaction['actions'][0]>([
  {
    head: () => 'Action',
    value: (v) => <Tag color={TagColor.Black} value={v.act.name}/>
  },
  {
    head: () => 'Account',
    value: (v) =>
      <a
        href={`/account/${v.act.account}/`}
        style={{ color: 'var(--activeColor)' }}
      >
        {v.act.account}
      </a>
  },
  {
    head: () => 'Executor',
    value: (v) =>
      <a
        href={`/account/${v.act.authorization[0]?.actor}/`}
        style={{ color: 'var(--activeColor)' }}
      >
        {v.act.authorization[0]?.actor}
      </a>
  },
  {
    head: () => 'Data',
    className: styles.datarow,
    value: (v) => <ObjectViewer data={v.act.data}/>
  },
  {
    head: () => 'Notify',
    value: (v) => createElement(Fragment, {}, ...(v.notified?.map(n => <Tag color={TagColor.Black} value={n}/>) ?? []))
  }
]);

export const TransactionPage = makeApp(
  () => {
    const { id } = useParams();

    const [transaction, isLoading, error] = useAsync(async () => (
      id ? getTransaction(id) : null
    ), [id]);

    useEffect(() => {
      if (transaction?.error || transaction?.executed === false) {
        window.location.href = '/404'
      }
    }, [transaction])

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

    if (transaction.executed) {

      return (
        <div className={styles.container}>
          <Block title="TX" subTitle={transaction.trx_id}>
            <div className={styles.summary}>
              <div className={styles.table}>

                <div className={styles.row}>
                  <p className={styles.text}>Block Number</p>
                  <a
                    href={`/block/${transaction?.actions[0]?.block_num}`}
                    className={styles.text}
                  >
                    {transaction.actions ? transaction.actions[0]?.block_num : ''}
                  </a>
                </div>

                <div className={styles.row}>
                  <p className={styles.text}>Produced by</p>
                  <a
                    href={`/account/${transaction?.actions[0].producer}/`}
                    className={styles.text}
                    style={{ color: 'var(--activeColor)' }}
                  >
                    {transaction.actions ? transaction?.actions[0]?.producer : ''}
                  </a>
                </div>

                <div className={styles.row}>
                  <p className={styles.text}>Hash</p>
                  <p className={styles.text}>{transaction.trx_id}</p>
                </div>

                <div className={styles.row}>
                  <p className={styles.text}>Block Time</p>
                  <p className={styles.text}>
                    {transaction.actions ? formatDate(transaction.actions[0]?.timestamp, 'yyyy-MM-dd H:mm') : ''}
                  </p>
                </div>

                <div className={styles.rowTable}>
                  <div className={styles.tableItem}>
                    <p className={styles.text}>Actions</p>
                    <p className={styles.text}>{transaction.actions?.length}</p>
                  </div>

                  <div className={styles.tableItem}>
                    <p className={styles.text}>Net</p>
                    <p className={styles.text}>{transaction.actions ? transaction.actions[0].net_usage_words : ''}</p>
                  </div>

                  <div className={styles.tableItem}>
                    <p className={styles.text}>CPU</p>
                    <p className={styles.text}>{transaction.actions ? transaction.actions[0].cpu_usage_us : ''}</p>
                  </div>
                </div>
              </div>
            </div>
          </Block>

          <Block title="Actions">
            <div className={styles.actions}>
              <ActionsTable items={transaction.actions}/>
            </div>
          </Block>

          <Block title="TX Raw Data">
            <Card className={styles.txRawData}>
              <ObjectViewer defaultOpen='open' data={transaction}/>
            </Card>
          </Block>
        </div>
      );
    } else {

      return <div/>
    }
  }
);
