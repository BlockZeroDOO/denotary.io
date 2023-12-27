import React, { createContext, createElement, FC, ReactNode, useEffect, useState } from "react";
import useWebSocket, { ReadyState } from "react-use-websocket";
import { Provider } from "react-redux";
import { useNavigate } from "react-router-dom";

import { Cookie, Footer, Header, Layout } from "./components";
import { store } from "./store";

export const WSContext = createContext({})

interface RequestInformation {
  timeoutId: number;
  action: string;
}

interface ISendAction {
  account: string,
  action: string,
  actionData: any,
  owner?: string
}

export const App: FC<{ children?: ReactNode; }> = ({ children }) => {
  const [session, setSession] = useState<string | null>(null)
  const [authorized, setAuthorized] = useState(false)
  const [transmissionState, setTransmissionState] = useState<RequestInformation | null>(null)
  const [openCookie, setOpenCookie] = useState(!localStorage.getItem('acceptedCookie'))

  const navigate = useNavigate()

  const { sendMessage, lastMessage, readyState } = useWebSocket<string>('ws://127.0.0.1:28000', {
    shouldReconnect: (closeEvent) => true,
  })

  const connected = readyState === ReadyState.OPEN

  const sendCommand = (data: any, timeout = true) => {
    if (!transmissionState) {
      if (timeout) {
        const timeout = setTimeout(() => {
          alert(`Operation ${data.action} timeout`);
        }, 10000);

        setTransmissionState({ timeoutId: timeout, action: data.action });
      }
      sendMessage(JSON.stringify(data));
    }
  }

  const sendAction = ({ account, action, actionData, owner }: ISendAction) => {
    if (session) {
      const data = {
        req: true,
        session,
        action: 'transaction',
        data: {
          account,
          name: action,
          data: actionData
        }
      };
      sendCommand(data)

      if (action === 'burnnft') {
        navigate(`/account/${owner}/`)
      }
    }
  }

  useEffect(() => {
    if (lastMessage !== null) {
      const message = JSON.parse(lastMessage.data)
      if (message.action === 'auth' && message.res === true) {
        setAuthorized(true)
        localStorage.setItem('account', message.result)
      }
      if (message.action === transmissionState?.action) {
        clearTimeout(transmissionState?.timeoutId)
        setTransmissionState(null);
      }
    }
  }, [lastMessage]);

  useEffect(() => {
    const sessionId = localStorage.getItem('session')
    if (sessionId && connected) {
      const data = { req: true, session: sessionId, action: 'auth' };
      sendCommand(data, false)
      setSession(sessionId)
    }
  }, [connected])

  const onCloseCookie = () => {
    setOpenCookie(false)
    localStorage.setItem('acceptedCookie', 'true')
  }

  const data = {
    connected,
    sendMessage,
    session,
    setSession,
    authorized,
    lastMessage,
    sendCommand,
    sendAction
  }

  return (
    <div>
      <Provider store={store}>
        <Layout>
          <Cookie
            isOpen={openCookie}
            onClose={onCloseCookie}
          />

          <WSContext.Provider value={data}>
            <Header/>
            {children}
          </WSContext.Provider>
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
