import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { makeApp } from "App";
import { useAsync } from "hooks/useAsync";
import { getBlock, IBlock } from "api/getBlock";
import { Block, Card, makeTable, ObjectViewer } from "../../components";
import { formatDate } from "../../library";

import styles from "./Block.module.sass";

const TransactionsTable = makeTable<IBlock['transactions'][0]>([
  {
    head: 'TX ID',
    className: styles.firstColumn,
    value: e =>
      <span className={styles.split}>
        <a
          data-link
          href={`/transaction/${e.trx.id}`}
          style={{ color: 'var(--primeColor)' }}
        >
          {e.trx.id}
        </a>
      </span>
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
    head: 'NFTActions Votes',
    value: e => e.trx.transaction.actions[0]?.name
  }
]);

export const BlockPage = makeApp(
  () => {
    const { id } = useParams();

    const [block, isLoading, error] = useAsync(async () => (
      id ? getBlock(+id) : null
    ), [id]);

    const navigate = useNavigate()

    useEffect(() => {
      if (block?.code === 400 || block?.code === 500) {
        navigate('/404')
      }
    }, [block])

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
        <Block title="Block" subTitle={block.block_num}>
          <div className={styles.summary}>
            <div className={styles.table}>
              <div className={styles.row}>
                <p className={styles.text}>Producer</p>
                <a
                  href={`/account/${block.producer}/`}
                  className={styles.text}
                  style={{ color: 'var(--activeColor)' }}
                >
                  {block.producer}
                </a>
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
                <p className={styles.text}>{block.transactions ? block.transactions.length : 0}</p>
              </div>
            </div>
          </div>
        </Block>

        <Block title="Transactions">
          <div className={styles.transactions}>
            <TransactionsTable items={block.transactions}/>
          </div>
        </Block>

        <Block title="Block Raw Data">
          <Card className={styles.rawData}>
            <ObjectViewer defaultOpen='open' data={block}/>
          </Card>
        </Block>
      </div>
    );
  }
);
