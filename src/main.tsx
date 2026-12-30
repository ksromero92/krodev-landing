import React from "react";
import ReactDOM from "react-dom/client";
import App from "./pages/App";
import "./index.css";

const Page = import.meta.env.DEV &&
  new URLSearchParams(location.search).get("preview") === "landing-v2"
  ? React.lazy(() => import("./pages/LandingPreview"))
  : App;

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <Page />
  </React.StrictMode>
);
