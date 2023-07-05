import { createBrowserRouter } from "react-router-dom";

import {
  BlockPage,
  BlocksPage,
  DashboardPage,
  MainPage,
  ProducersPage,
  TransactionPage,
  TransactionsPage
} from "./pages";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainPage/>,
  },
  {
    path: "dashboard",
    element: <DashboardPage/>,
  },
  {
    path: 'transaction/:id',
    element: <TransactionPage/>
  },
  {
    path: 'block/:id',
    element: <BlockPage/>
  },
  {
    path: 'producers',
    element: <ProducersPage/>
  },
  {
    path: 'blocks',
    element: <BlocksPage/>
  },
  {
    path: 'transactions',
    element: <TransactionsPage/>
  },
]);
