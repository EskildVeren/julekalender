import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./App.css";
import Day from "./components/Day.tsx";
import { day14 } from "./days/day14.ts";

const currentDay = day14;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Day data={currentDay} />
  </StrictMode>,
);
