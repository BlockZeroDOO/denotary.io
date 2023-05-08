import { App } from "App";
import { Blocks } from "widgets/Blocks";
import { NetworkStats } from "widgets/NetworkStats";
import { Producers } from "widgets/Producers";
import { Transactions } from "widgets/Transactions";

export const Main = () => {

  return (
    <App>
      <NetworkStats />
      <Blocks />
      <Producers />
      <Transactions />
    </App>
  );
};