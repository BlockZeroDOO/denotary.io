import { BlockPage } from "pages/Block/Block";
import { MainPage } from "pages/Main";
import { ProducersPage } from "pages/Producers";
import { TransactionPage } from "pages/Transaction";
import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainPage />,
  },
  {
    path: 'transaction/:id',
    element: <TransactionPage />
  },
  {
    path: 'block/:id',
    element: <BlockPage />
  },
  {
    path: 'producers',
    element: <ProducersPage />
  }
]);