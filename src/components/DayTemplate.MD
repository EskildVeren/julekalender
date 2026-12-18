import { useState } from "react";

export default function Day16() {
  const [solved, setSolved] = useState(false);
  const [text, setText] = useState("");
  const code = KODEORD;
  const onsSubmit = () => {
    if (text.toLowerCase() == code.toLowerCase()) {
      setSolved(true);
    }
  };

  return (
    <>
      <h1>Dag XX - KALENDERTITTEL</h1>
      <p>KALENDERHISTORIE</p>
      <p>KALENDERSPØRSMÅL</p>
      <label>
        SVARTYPE
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder=""
        />
      </label>

      <button onClick={onsSubmit}>SVARKNAPPTEKST</button>
      {solved ? <SolvedText /> : " "}
    </>
  );
}

function SolvedText() {
  return (
    <>
      <p>LØSNINGSTITTEL</p>
      <p>LØSNINGSBESRKIVELSE</p>
    </>
  );
}
