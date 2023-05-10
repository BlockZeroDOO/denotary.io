import { getBlock } from "api/getBlock";
import { makeApp } from "App";
import { Block } from "components/Block";
import { Card } from "components/Card";
import { ObjectViewer } from "components/Object";
import { makeTable } from "components/Table";
import { useAsync } from "hooks/useAsync";
import { ReactNode } from "react";
import { useParams } from "react-router-dom";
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

        <Block title="Block Raw Data">
          <Card overflow={{ x: 'auto' }}>
            <ObjectViewer defaultOpen='open' data={block} />
          </Card>
        </Block>
      </>
    );
  }
);