import { useState } from "react";

export default function Day18() {
  const [solved, setSolved] = useState(false);
  const [text, setText] = useState("");
  const code = "1881";
  const onsSubmit = () => {
    if (text.toLowerCase() == code.toLowerCase()) {
      setSolved(true);
    }
  };

  return (
    <>
      <h1>Dag 18 - Jakten på den magiske julesekken</h1>
      <p>
        Produksjonen av squishies og andre leker går glimrende og det ser ut som
        at Julenissen vil få nok leker til alle barna på juleaften. Et lite
        problem er at Julenissen ikke vet hvor nissesekken er. Nissesekken er en
        magisk brun tøysekk som julenissen har på ryggen når han gir ut gavene.
        Den vil alltid veie like mye og virke like stor på utsiden, uansett hvor
        mange gaver som er inni. Den er helt nødvendig for å få levert gaver til
        alle barna. Siden Julenissen ikke vet hvor den er, ligger alle lekene i
        en haug i rommet. Rommet er ikke magisk, og hvis lekeproduksjonen
        fortsetter som nå vil rommet være overfyllt av leker innen dagen er
        omme.
      </p>
      <p>Kan du finne den magiske julesekken, og koden som er på?</p>
      <label>
        Kode på sekken
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder=""
        />
      </label>

      <button onClick={onsSubmit}>Send sekkekode</button>
      {solved ? <SolvedText /> : ""}
      <footer></footer>
    </>
  );
}

function SolvedText() {
  return (
    <>
      <p>Nissesekken er funnet!</p>
      <p>
        Du gir Julenissen sekken. Julenissen knipser tre ganger, og alle gavene
        flyr inn i nissessekken. Siden gaveproduksjonen er i boks gjenstår det
        bare å gjøre klar sleden.
      </p>
    </>
  );
}

/**
 * Hvor er den magiske gavesekken?
 * Hvor er reinsdyrene?
 * Julepusen
 * Klargjøre sleden
 *
 * 17 - Hva skal lages?
 * 18 -
 * 19 -
 * 20 -
 * 21 -
 * 22 -
 * 23 -
 * 24 - Noe med levering av gavene
 */
