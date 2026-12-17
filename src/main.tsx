import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./App.css";
import Day16 from "./components/Day16.tsx";

//const currentDay = day15;
//<Day data={currentDay} />;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Day16 />
  </StrictMode>,
);
