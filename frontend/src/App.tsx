import { createElement, FC, ReactNode } from "react";

import { Footer, Header, Layout } from "./components";

export const App: FC<{ children?: ReactNode; }> = ({ children }) => {
  return (
    <div>
      <Layout>
        <Header/>
        {children}
        <Footer/>
      </Layout>
    </div>
  );
};

export function makeApp<T extends FC>(C: T): FC {
  return () => (
    <App>
      {createElement(C, {})}
    </App>
  );
}
