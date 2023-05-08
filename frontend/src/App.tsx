import { Footer } from "components/Footer";
import { Header } from "components/Header";
import { Layout } from "components/Layout";
import { FDate } from "library/FDate";
import { createElement, FC, ReactNode } from "react";

export const App: FC<{ children?: ReactNode; }> = ({ children }) => {
  return (
    <Layout>
      <Header />

      {children}

      <Footer>
        {new FDate().format('YYYY')}. Block Explorer for GlobalForce blockchain
      </Footer>
    </Layout>
  );
};

export function makeApp<T extends FC>(C: T): FC {
  return () => (
    <App>
      {createElement(C, {})}
    </App>
  );
}