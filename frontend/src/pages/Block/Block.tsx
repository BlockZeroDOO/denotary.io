import { useNavigate, useParams } from "react-router-dom";

import { makeApp } from "App";
import { useAsync } from "hooks/useAsync";
import { getBlock, IBlock } from "api/getBlock";
import { Block, Card, makeTable, ObjectViewer } from "../../components";
import { formatDate } from "../../library";

import styles from "./Block.module.sass";

// const SummaryTable = makeTable<{ key: string, value: ReactNode; }>([
//   {
//     className: styles.keyrow,
//     value: e => e.key,
//   },
//   {
//     value: e => e.value
//   }
// ]);

const TransactionsTable = makeTable<IBlock['transactions'][0]>([
  {
    head: 'TX ID',
    className: styles.firstColumn,
    value: e => {
      const navigate = useNavigate();

      return (
        <span className={styles.split}>
          <a data-link onClick={() => navigate(`/transaction/${e.trx.id}`)}>
            {e.trx.id}
          </a>
        </span>
      );
    }
  },
  {
    head: 'Expiration',
    className: styles.expiration,
    value: e => formatDate(e.trx.transaction.expiration, 'yyyy-MM-dd H:mm')
  },
  {
    head: 'CPU',
    value: e => e.cpu_usage_us
  },
  {
    head: 'NET',
    value: e => e.net_usage_words
  },
  {
    head: 'Actions',
    value: e => e.trx.transaction.actions[0]?.name
  }
]);

export const BlockPage = makeApp(
  () => {
    const { id } = useParams();

    const [block, isLoading, error] = useAsync(async () => (
      id ? getBlock(+id) : null
    ), [id]);

    const transactionsTest = {
      transactions: [
        {
          trx: {
            id: '83e3c42e6029f8a4140b88dbada59379cd5f93f939377bbf9523622ec705a4ff',
            transaction: {
              expiration: '2023-07-06T10:31:38.000',
              actions: [
                {
                  name: 'action1'
                },
                {
                  name: 'action2'
                }
              ]
            }
          },
          cpu_usage_us: 5,
          net_usage_words: 10
        },
        {
          trx: {
            id: '83e3c42e6029f8a4140b88dbada59379cd5f93f939377bbf9523622ec705a4ff',
            transaction: {
              expiration: '2023-07-06T10:31:38.000',
              actions: [
                {
                  name: 'action1'
                },
                {
                  name: 'action2'
                }
              ]
            }
          },
          cpu_usage_us: 5,
          net_usage_words: 10
        }
      ]
    }

    if (isLoading) {
      return (
        <Block title="Loading...">
          Data loading now
        </Block>
      );
    }

    if (!block) {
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
        <Block title="Block">
          <div className={styles.summary}>
            <div className={styles.table}>
              <div className={styles.row}>
                <p className={styles.text}>Producer</p>
                <p className={styles.text}>{block.producer}</p>
              </div>
              <div className={styles.row}>
                <p className={styles.text}>Id</p>
                <p className={styles.text}>{block.id}</p>
              </div>
              <div className={styles.row}>
                <p className={styles.text}>Previous</p>
                <p className={styles.text}>{block.previous}</p>
              </div>
              <div className={styles.row}>
                <p className={styles.text}>Confirmations</p>
                <p className={styles.text}>{block.confirmed}</p>
              </div>
              <div className={styles.row}>
                <p className={styles.text}>Action Mroot</p>
                <p className={styles.text}>{block.action_mroot}</p>
              </div>
              <div className={styles.row}>
                <p className={styles.text}>Transaction Mroot</p>
                <p className={styles.text}>{block.transaction_mroot}</p>
              </div>
              <div className={styles.row}>
                <p className={styles.text}>Time</p>
                <p className={styles.text}>{formatDate(block.timestamp, 'yyyy-MM-dd H:mm')}</p>
              </div>
              <div className={styles.row}>
                <p className={styles.text}>Transactions</p>
                <p className={styles.text}>{block.transactions.length}</p>
              </div>
            </div>
          </div>
        </Block>

        <Block title="Transactions">
          <div className={styles.transactions}>
            <TransactionsTable items={block.transactions}/>
            {/*<TransactionsTable items={transactionsTest.transactions}/>*/}
          </div>
        </Block>

        <Block title="Block Raw Data">
          <Card overflow={{ x: 'auto' }}>
            <ObjectViewer defaultOpen='open' data={block}/>
            {/*{JSON.stringify(block)}*/}
          </Card>
        </Block>
      </div>
    );
  }
);
