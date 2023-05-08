import { Footer } from "components/Footer";
import { Header } from "components/Header";
import { Layout } from "components/Layout";
import { RouterProvider } from "react-router-dom";
import { router } from "router";

export const App = () => {

  return (
    <>
      <Layout>
        <Header />

        <RouterProvider {...{ router }} />
        <Footer>
          2022. Block Explorer for GlobalForce blockchain
        </Footer>
      </Layout>
    </>
  );
};