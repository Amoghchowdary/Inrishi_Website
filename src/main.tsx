import { initCinematic } from "./cinematic-bridge";
import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { getRouter } from "./router";
import "./styles.css";

const router = getRouter();

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const mount = document.getElementById("root");
if (mount) ReactDOM.createRoot(mount).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);

else if (document.body.dataset["cinematicSite"]) initCinematic();
