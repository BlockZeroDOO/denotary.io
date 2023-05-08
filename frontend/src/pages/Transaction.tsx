import { getTransaction } from "api/getTransaction";
import { makeApp } from "App";
import { Block } from "components/Block";
import { useAsync } from "hooks/useAsync";
import { useParams } from "react-router-dom";
import { TransactionActions, TransactionRawData, TransactionSummary } from "widgets/Transaction";

export const Transaction = makeApp(
  () => {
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
      <>
        <TransactionSummary {...{ transaction }} />
        <TransactionActions {...{ transaction }} />
        <TransactionRawData {...{ transaction }} />
      </>
    );
  }
);