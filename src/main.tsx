import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./App.css";
import Day from "./components/Day.tsx";
import { day15 } from "./days/day15.ts";

const currentDay = day15;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Day data={currentDay} />
  </StrictMode>,
);
