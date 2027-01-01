import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css";

// React draws the whole component tree inside the root element in index.html.
// StrictMode repeats some work in development to help catch mistakes early.
ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
