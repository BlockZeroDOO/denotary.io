import { Footer } from "components/Footer";
import { Header } from "components/Header";
import { Layout } from "components/Layout";
import { FC, ReactNode } from "react";
import { RouterProvider } from "react-router-dom";
import { router } from "router";

export const App: FC<{ children?: ReactNode; }> = ({ children }) => {
  return (
    <Layout>
      <Header />

      {children}

      <Footer>
        2022. Block Explorer for GlobalForce blockchain
      </Footer>
    </Layout>
  );
};