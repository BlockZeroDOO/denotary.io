import React, { createElement, FC, ReactNode, useState } from "react";
import { Provider } from "react-redux";

import { Cookie, Footer, Header, Layout } from "./components";
import { store } from "./store";

export const App: FC<{ children?: ReactNode; }> = ({ children }) => {
  const [openCookie, setOpenCookie] = useState(!localStorage.getItem('acceptedCookie'))

  const onCloseCookie = () => {
    setOpenCookie(false)
    localStorage.setItem('acceptedCookie', 'true')
  }

  return (
    <div>
      <Provider store={store}>
        <Layout>
          <Cookie
            isOpen={openCookie}
            onClose={onCloseCookie}
          />

          <Header/>
          {children}
          <Footer/>
        </Layout>
      </Provider>
    </div>
  )
}

export function makeApp<T extends FC>(C: T): FC {
  return () => (
    <App>
      {createElement(C, {})}
    </App>
  );
}
