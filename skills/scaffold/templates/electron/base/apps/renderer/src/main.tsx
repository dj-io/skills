import "@renderer/ui/global/reset.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "@renderer/app/App";
import { mirrors } from "@renderer/bridge/mirrors";

await Promise.all(Object.values(mirrors).map((mirror) => mirror.ready));
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
