import { useState } from "react";
import "./App.css";

function App() {
  const [helpStatus, setHelpStatus] = useState<
    "NOTSELECTED" | "ACCEPTED" | "DENIED"
  >("NOTSELECTED");
  return (
    <>
      <h1>Kan du hjelpe nissen?</h1>
      <p>
        Med et uhell lukket Nissen døra til sitt hemmelige hvelv mens alvene
        jobbet med hvelv-renovasjoner. Nå er alle alvene låst inne i hvelvet.
        Hvelvet har en kodelås, men nissen har glemt koden. Uten alvene kan ikke
        julenissen lage alle gavene til juleaften og uten gaver til barna blir
        det ikke noe jul! Kan du hjelpe nissen finne koden til hvelvet og redde
        julen?
      </p>
      <button onClick={() => setHelpStatus("ACCEPTED")}>Ja</button>
      <button onClick={() => setHelpStatus("DENIED")}>Nei</button>
      <AcceptanceStatus status={helpStatus} />
    </>
  );
}

function AcceptanceStatus({
  status,
}: {
  status: "NOTSELECTED" | "ACCEPTED" | "DENIED";
}) {
  if (status == "ACCEPTED") {
    return (
      <p>
        Jippi! Nissen er trøtt etter en lang og sørgefull dag. Mer instrukser
        kommer i morgen. Alvene er vel ikke så bortskjemte at et de trenger vann
        og mat hver dag?
      </p>
    );
  }
  if (status == "DENIED") {
    return (
      <p>
        Nissen oppfordrer deg sterkt til å si ja. Du vil vel ikke skuffe alle
        barna?
      </p>
    );
  }
}

export default App;
