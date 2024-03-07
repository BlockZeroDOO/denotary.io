import { createBrowserRouter, Navigate } from "react-router-dom";

import {
  BlockPage,
  BlocksPage,
  DashboardPage,
  MainPage,
  ProducersPage,
  TransactionPage,
  TransactionsPage,
  NotFoundPage,
  AccountPage,
  NFTPage,
  TokenPage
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
  {
    path: 'account/:id',
    element: <AccountPage/>
  },
  {
    path: 'nft/:id',
    element: <NFTPage/>
  },
  {
    path: 'token/:id',
    element: <TokenPage/>
  },
  {
    path: '404',
    element: <NotFoundPage/>
  },
  {
    path: '*',
    element: <Navigate to={'/404'}/>
  },
]);
