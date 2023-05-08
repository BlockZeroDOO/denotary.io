import { App } from "App";
import { getElementById } from "library/dom";
import { createRoot } from "react-dom/client";

createRoot(getElementById('root')!)
  .render(<App />);
