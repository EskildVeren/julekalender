import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./App.css";
import Day11 from "./days/Day11.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Day11 />
  </StrictMode>,
);
