import { useState } from "react";

export default function Day12() {
  const [solved, setSolved] = useState(false);
  const [text, setText] = useState("");
  const code = "alvinator_3000";
  const onsSubmit = () => {
    if (text == code) {
      setSolved(true);
    }
  };

  return (
    <>
      <h1>Dag 12</h1>
      <h2>Inn is nissens hvelv</h2>
      <p>Nissen har fundert lenge på hvordan han kan løse alvekrisen.</p>
      <p>Kan du hjelpe nissen finne lappen med koden til hvelvet?</p>
      <label>
        Hemmelig kode
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Hemmelig kode"
        />
      </label>

      <button onClick={onsSubmit}>Prøv kode</button>
      {solved ? <SolvedText /> : " "}
    </>
  );
}

function SolvedText() {
  return (
    <>
      <p>Dere hører et klikk og hvelvet går opp. Koden var riktig!</p>
      <p>
        Dere titter inn i hvelvet. Der ligger mange alver på gulvet. Oi sier
        nissen. Han priker borti en med en pinne. Ingen reaksjon. Ikke en
        bevegelse, ikke en lyd. Alvene hadde gått tom for oksygen i løpet av
        natten. Uten alvene har ikke nissen nok arbeidskraft til å lage alle
        gavene til jul. Hva skal nissen gjøre nå?
      </p>
    </>
  );
}
