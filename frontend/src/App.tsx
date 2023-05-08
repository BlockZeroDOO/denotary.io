import { Footer } from "components/Footer";
import { Header } from "components/Header";
import { Layout } from "components/Layout";
import { Blocks } from "widgets/Blocks";
import { NetworkStats } from "widgets/NetworkStats";
import { Producers } from "widgets/Producers";
import { Transactions } from "widgets/Transactions";

export const App = () => {

  return (
    <>
      <Layout>
        <Header />

        <NetworkStats />
        <Blocks />
        <Producers />
        <Transactions />

        <Footer>
          2022. Block Explorer for GlobalForce blockchain
        </Footer>
      </Layout>
    </>
  );
};