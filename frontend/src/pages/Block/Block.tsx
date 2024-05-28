import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { useAsync } from "hooks";
import { getBlock, IBlock } from "api";
import { Block, Card, makeTable, ObjectViewer } from "components";
import { formatDate } from "library";

import styles from "./Block.module.sass";

const TransactionsTable = makeTable<IBlock['transactions'][0]>([
  {
    head: 'TX ID',
    className: styles.firstColumn,
    value: e => {
      const navigate = useNavigate()

      const trxPath = typeof e.trx !== 'string' ? `/transaction/${e.trx.id}` : `/transaction/${e.trx}`

      return (
        <span className={styles.split}>
        <a
          href={trxPath}
          onClick={(event) => {
            event.preventDefault()
            navigate(trxPath)
            window.scrollTo(0, 0)
          }}
          style={{ color: 'var(--primeColor)' }}
        >
          {typeof e.trx !== 'string' ? e.trx?.id : e.trx}
        </a>
      </span>
      )
    }
  },
  {
    head: 'Expiration',
    className: styles.expiration,
    value: e => e.trx?.transaction?.expiration ? formatDate(e.trx.transaction.expiration, 'yyyy-MM-dd H:mm') : ''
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
    head: 'Actions Votes',
    value: e => e.trx?.transaction?.actions[0]?.name ?? ''
  }
]);

export const BlockPage = () => {
  const { id } = useParams();
  const navigate = useNavigate()

  const [block, isLoading, error] = useAsync(async () => (
    id ? getBlock(+id) : null
  ), [id]);

  useEffect(() => {
    if (block?.code === 400 || block?.code === 500) {
      navigate('404')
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
                onClick={(event) => {
                  event.preventDefault()
                  navigate(`/account/${block.producer}/`)
                  window.scrollTo(0, 0)
                }}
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
              <p className={styles.text}>{block.timestamp ? formatDate(block.timestamp, 'yyyy-MM-dd H:mm') : ''}</p>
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
