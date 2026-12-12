import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./App.css";
import App from "./App.tsx";
import Day12 from "./days/Day12.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Day12 />
  </StrictMode>,
);
