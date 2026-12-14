import { useState } from "react";

function Day11() {
  const [solved, setSolved] = useState(false);
  const [text, setText] = useState("");
  const code = "christmas_kitty";
  const onsSubmit = () => {
    if (text == code) {
      setSolved(true);
    }
  };

  return (
    <>
      <h1>Dag 11</h1>
      <h2>Inn is nissens hvelv</h2>
      <p>
        Nissen har lett høyt og lavt, men kan ikke finne lappen med koden til
        hvelvet. Du spør han hva lappen ser ut som. Han svarer at det er en
        liten lapp brettet en gang. Den er kanskje litt skrukkete siden den har
        vært med nissen på mange reiser rundt kloden. Lappen hat to rare
        syv-tall. Syv siden g er den syvende bokstaven i alfabetet. GG, som i
        Gledelig Gjul. Kanskje den falt ut av lomma hans mens han inspiserte
        kalenderfabrikken? Kanskje den ligger på en kalendergave?
      </p>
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

export default Day11;
