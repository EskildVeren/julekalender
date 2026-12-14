import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./App.css";
import Day from "./components/Day.tsx";
import { day13 } from "./days/day13.ts";

const currentDay = day13;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Day data={currentDay} />
  </StrictMode>,
);
