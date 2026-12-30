import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/anton/latin.css";
import "@fontsource-variable/hanken-grotesk";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
