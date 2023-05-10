import { makeApp } from "App";
import { Blocks } from "widgets/Blocks";
import { NetworkStats } from "widgets/NetworkStats";
import { Producers } from "widgets/Producers";
import { Transactions } from "widgets/Transactions";

export const MainPage = makeApp(
  () => {

    return (
      <>
        <NetworkStats />
        <Blocks />
        <Producers />
        <Transactions />
      </>
    );
  }
);