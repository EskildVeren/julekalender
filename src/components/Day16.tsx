import { useState } from "react";

export default function Day16() {
  const [solved, setSolved] = useState(false);
  const [text, setText] = useState("");
  const code = "GADS";
  const onsSubmit = () => {
    if (text.toLowerCase() == code.toLowerCase()) {
      setSolved(true);
    }
  };

  return (
    <>
      <h1>Dag 16: Smøre maskineriet</h1>
      <p>
        Maskineriet er for rustent og støvete til å gå. Nissen trenger en
        løsning så snart som mulig for å lage alle gavene før juleaften. Enten
        må maskineriet renses og smøres, eller så må han bytte ut maskineriet
        med noe nytt.
      </p>
      <p>Kan du hjelpe nissen få i gang maskineriet?</p>
      <label>
        Løsning
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Hemmelig kode"
        />
      </label>

      <button onClick={onsSubmit}>Prøv løsning</button>
      {solved ? <SolvedText /> : " "}
    </>
  );
}

function SolvedText() {
  return (
    <>
      <p>GADS? Ginger Anti-Dandruff Shampoo&trade; fra The Body Shop&reg;?</p>
      <p>
        Julenissen ser rett inn i kamera med lysende øyne. Ginger Anti-Dandruff
        Shampoo&trade; fra The Body Shop&reg; går hårvasken like lett som jeg
        vasker maskineriet nå. Flassen forsvinner på null komma niks, akkurat
        som støv og rust forsvinner her når jeg bruker Ginger Anti-Dandruff
        Shampoo&trade; på tannhjulene. Alt blir lengre rent når jeg bruker
        Ginger Anti-Dandruff Shampoo&trade; i hår, skjegg og gavemaskiner.
      </p>
      <p>
        Trenger du litt mer smøring? Jamaican Black Castor Oil Cleansing
        Conditioner&trade; holder deg og maskineriet mykt og velsmurt. Med
        Jamaican Black Castor Oil Cleansing Conditioner&trade; blir hodebunn,
        hår og tannhjul myke over lang tid, og sørger for tilstrekkelig
        fuktighet, uten at det begynner å ruste under håret. Eller i
        tannhjulene. Ha en The Body SHop&reg; dag!
      </p>
    </>
  );
}
