import { Footer } from "components/Footer";
import { Header } from "components/Header";
import { Layout } from "components/Layout";
import { ReactComponent as DashboardIcon } from "icons/dashboardIcon.svg";
import { ReactComponent as ProducersIcon } from "icons/producersIcon.svg";
import { FDate } from "library/FDate";
import { createElement, FC, ReactNode } from "react";
import { useNavigate } from "react-router-dom";

export const App: FC<{ children?: ReactNode; }> = ({ children }) => {
  const navigate = useNavigate();

  return (
    <Layout>
      <Header>
        <nav>
          <a onClick={() => navigate('/')}><DashboardIcon /> Dashboard</a>
          <a onClick={() => navigate('/producers')}><ProducersIcon /> Producers</a>
        </nav>
      </Header>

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