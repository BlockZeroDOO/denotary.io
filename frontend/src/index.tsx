import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import { getElementById } from "library/dom";
import { router } from "router";

createRoot(getElementById('root')!)
  .render(<RouterProvider {...{ router }} />);
