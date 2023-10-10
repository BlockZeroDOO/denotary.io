import { createContext, createElement, FC, ReactNode, useEffect, useState } from "react";
import useWebSocket, { ReadyState } from "react-use-websocket";

import { Cookie, Footer, Header, Layout } from "./components";

export const WSContext = createContext({})

export const App: FC<{ children?: ReactNode; }> = ({ children }) => {
  const [session, setSession] = useState<string | null>(null)

  const { sendMessage, lastMessage, readyState } = useWebSocket('ws://127.0.0.1:28000', {
    shouldReconnect: (closeEvent) => true,
  })

  useEffect(() => {
    const sessionId = localStorage.getItem('session')
    setSession(sessionId)
  }, [])

  const isNewUser = !localStorage.getItem('acceptedCookie')
  const connected = readyState === ReadyState.OPEN
  const data = { connected, sendMessage, session, setSession }

  return (
    <div>
      <Layout>
        <Cookie isOpen={isNewUser}/>
        <WSContext.Provider value={data}>
          <Header/>
          {children}
        </WSContext.Provider>
        <Footer/>
      </Layout>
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
