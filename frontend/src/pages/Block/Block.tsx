import { getBlock, IBlock } from "api/getBlock";
import { makeApp } from "App";
import { Block } from "components/Block";
import { Card } from "components/Card";
import { ObjectViewer } from "components/Object";
import { makeTable } from "components/Table";
import { useAsync } from "hooks/useAsync";
import { ReactNode } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { formatter } from "utils";

import styles from "./Block.module.sass";

const SummaryTable = makeTable<{ key: string, value: ReactNode; }>([
  {
    className: styles.keyrow,
    value: e => e.key
  },
  {
    value: e => e.value
  }
]);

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
    value: e => formatter(e.trx.transaction.expiration)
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
      <>
        <Block title="Block" subTitle="">
          <Card overflow={{ x: 'auto' }}>
            <SummaryTable items={[
              { key: 'Producer', value: <>{block.producer}</> },
              { key: 'Id', value: <>{block.id}</> },
              { key: 'Previous', value: <>{block.previous}</> },
              { key: 'Confirmations', value: <>{block.confirmed}</> },
              { key: 'Action Mroot', value: <>{block.action_mroot}</> },
              { key: 'Transaction Mroot', value: <>{block.transaction_mroot}</> },
              { key: 'Time', value: <>{formatter(block.timestamp)}</> },
              { key: 'Transactions', value: <>{block.transactions.length}</> }
            ]} />
          </Card>
        </Block>

        <Block title="Transactions">
          <Card overflow={{ x: 'auto' }}>
            <TransactionsTable items={block.transactions} />
          </Card>
        </Block>

        <Block title="Block Raw Data">
          <Card overflow={{ x: 'auto' }}>
            <ObjectViewer defaultOpen='open' data={block} />
          </Card>
        </Block>
      </>
    );
  }
);