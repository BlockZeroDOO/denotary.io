import { App } from "App";
import { getElementById } from "library/dom";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "router";

createRoot(getElementById('root')!)
  .render(<RouterProvider {...{ router }} />);
