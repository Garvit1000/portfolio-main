import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

// Hide images that fail to load (their frames keep their own background)
window.addEventListener(
  "error",
  (e) => {
    if (e.target instanceof HTMLImageElement) e.target.classList.add("img-failed");
  },
  true,
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
