import { createElement, FC, ReactNode } from "react";

import { FDate } from "library/FDate";
import { Footer, Header, Layout } from "./components";

export const App: FC<{ children?: ReactNode; }> = ({ children }) => {
  return (
    <Layout>
      <Header/>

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
