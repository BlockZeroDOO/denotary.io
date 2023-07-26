import { createElement, Fragment, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getTransaction, ITransaction } from "api/getTransaction";
import { makeApp } from "App";
import { useAsync } from "hooks/useAsync";
import { Block, Card, makeTable, ObjectViewer, Tag, TagColor } from "../../components";
import { formatDate } from "../../library";

import styles from "./Transaction.module.sass";

const ActionsTable = makeTable<ITransaction['actions'][0]>([
  {
    head: () => 'Action',
    value: (v) => <Tag color={TagColor.Black} value={v.act.name}/>
  },
  {
    head: () => 'Account',
    value: (v) => {
      const navigate = useNavigate()

      return <a onClick={() => navigate(`/account/${v.act.account}`)}>{v.act.account}</a>
    }
  },
  {
    head: () => 'Executor',
    value: (v) => {
      const navigate = useNavigate()

      return <a
        onClick={() => navigate(`/account/${v.act.authorization[0]?.actor}`)}>{v.act.authorization[0]?.actor}</a>
    }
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
    const navigate = useNavigate();

    const [transaction, isLoading, error] = useAsync(async () => (
      id ? getTransaction(id) : null
    ), [id]);

    useEffect(() => {
      if (transaction?.executed === false) {
        navigate('/404')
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

    return (
      <div className={styles.container}>
        <Block title="TX" subTitle={transaction.trx_id}>
          <div className={styles.summary}>
            <div className={styles.table}>
              <div className={styles.row}>
                <p className={styles.text}>Block Number</p>
                <p className={styles.text}>
                  <a onClick={() => navigate(`/block/${transaction?.actions[0]?.block_num}`)}>
                    {transaction.actions ? transaction.actions[0]?.block_num : ''}
                  </a>
                </p>
              </div>
              <div className={styles.row}>
                <p className={styles.text}>Produced by</p>
                <a
                  onClick={() => navigate(`/account/${transaction?.actions[0].producer}`)}
                  className={styles.text}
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
              <div className={styles.row}>
                <p className={styles.text}>Actions</p>
                <p className={styles.text}>{transaction.actions?.length}</p>
              </div>
              <div className={styles.row}>
                <p className={styles.text}>Net</p>
                <p className={styles.text}>{transaction.actions ? transaction.actions[0].net_usage_words : ''}</p>
              </div>
              <div className={styles.row}>
                <p className={styles.text}>CPU</p>
                <p className={styles.text}>{transaction.actions ? transaction.actions[0].cpu_usage_us : ''}</p>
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
  }
);
