import { ITransaction } from "api/getTransaction";
import { Block } from "components/Block";
import { Card } from "components/Card";
import { ObjectViewer } from "components/Object";
import { FC } from "react";

export const TransactionRawData: FC<{ transaction: ITransaction; }> = ({ transaction }) => {

  return (
    <Block title="TX Raw Data">
      <Card overflow={{ x: 'auto' }}>
        <ObjectViewer defaultOpen='open' data={transaction} />
      </Card>
    </Block>
  );
};