import "bootstrap/dist/css/bootstrap.min.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { translate } from "./i18n/index.ts";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error(translate("errors.rootNotFound"));
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
