import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./App.css";
import Day18 from "./components/Day18.tsx";

//const currentDay = day15;
//<Day data={currentDay} />;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Day18 />
  </StrictMode>,
);
