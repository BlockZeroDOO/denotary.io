import { Block } from "components/Block";
import { createBrowserRouter } from "react-router-dom";
import { Blocks } from "widgets/Blocks";
import { NetworkStats } from "widgets/NetworkStats";
import { Producers } from "widgets/Producers";
import { Transactions } from "widgets/Transactions";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <NetworkStats />
        <Blocks />
        <Producers />
        <Transactions />
      </>
    ),
  },
  {
    path: 'transaction/:id',
    element: (
      <>
        <Block title="TX">
          <h1>Hello world</h1>
        </Block>
      </>
    )
  }
]);