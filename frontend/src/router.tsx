import { Block } from "components/Block";
import { Main } from "pages/Main";
import { Transaction } from "pages/Transaction";
import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
  },
  {
    path: 'transaction/:id',
    element: <Transaction />
  }
]);