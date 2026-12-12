import { useState } from "react";

export default function Day13() {
  const [solved, setSolved] = useState(false);
  const [text, setText] = useState("");
  const code = "hval";
  const onsSubmit = () => {
    if (text == code) {
      setSolved(true);
    }
  };

  return (
    <>
      <h1>Dag 13</h1>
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
      <p>Hval? Hvalhvalhval?</p>
      <p>Valvalvalvalv?</p>
      <p>ALLLLLLLLLV?</p>
      <p>SELFØLGELIG! roper nissen.</p>
    </>
  );
}
