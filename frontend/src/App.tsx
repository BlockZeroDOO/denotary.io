import { createElement, FC, ReactNode, useState } from "react";

import { Cookie, Footer, Header, Layout } from "./components";

export const App: FC<{ children?: ReactNode; }> = ({ children }) => {

  const isNewUser = !localStorage.getItem('acceptedCookie')

  return (
    <div>
      <Layout>
        <Cookie isOpen={isNewUser}/>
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
