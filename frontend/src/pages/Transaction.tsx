import { getTransaction } from "api/getTransaction";
import { App } from "App";
import { Block } from "components/Block";
import { useAsync } from "hooks/useAsync";
import { useParams } from "react-router-dom";
import { TransactionActions, TransactionSummary } from "widgets/Transaction";
import { TransactionRawData } from "widgets/Transaction/TransactionRawData";

export const Transaction = () => {
  const { id } = useParams();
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
    <App>
      <TransactionSummary {...{ transaction }} />
      <TransactionActions {...{ transaction }} />
      <TransactionRawData {...{ transaction }} />
    </App>
  );
};