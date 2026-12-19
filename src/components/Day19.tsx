import { useState } from "react";

export default function Day19() {
  const [solved, setSolved] = useState(false);
  const [text, setText] = useState("");
  const code = "reinsdyrreinsdyr";
  const onsSubmit = () => {
    if (text.toLowerCase() == code.toLowerCase()) {
      setSolved(true);
    }
  };

  return (
    <>
      <h1>Dag 19 - Finne reinsdyrene</h1>
      <p>
        Nissen tar deg til reinsdyrsleden som tar han jorden rundt hvert år. For
        å kompensere for 48 timers skift på juleaften, har de ferie utenom
        Julenissens årlige gavelevering. Som nordmenn flest er de glade i å dra
        til syden i ferien for å holde seg varme. Problemet er at reinsdyrene
        ikke kan lese en kalender, de er tross alt reinsdyr. De kan derfor ikke
        bruke en kalender og vet ikke når de skal hjem igjen til Svalbard der
        Julenissen bor. For å unngå dette har Julenissen tidligere prøvd å forby
        dem fra å dra til syden i ferien. Dette førte til at reinsdyrene
        streiket, og at juleaften ble en dag forsinket i 1924. Avtalen etter
        oppgjøret av 1925 var at reinsdyrene skulle reise opp til Svalbard når
        Julenissen roper kalleordet mens han er vendt sørover. Problemet er at
        Julenissen ikke husker kalleordet, da det er litt for langt for han. Han
        vet at det står i kontrakten han signerte med reinsdyrene, men han vet
        ikke hvor den er
      </p>
      <p>Husker du det kalleordet til reinsdyrene?</p>
      <label>
        Kalleord
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder=""
        />
      </label>

      <button onClick={onsSubmit}>Rop kalleord</button>
      {solved ? <SolvedText /> : ""}
      <footer></footer>
    </>
  );
}

function SolvedText() {
  return (
    <>
      <p>REINSDYRREINSDYR</p>
      <p>
        Det var kanskje ikke det mest kompliserte ordet, men til nissens forsvar
        var det et langt ord som brukes sjeldent i det norske språket.
        Antiklimatisk nok skjer det ikke noe når dere roper REINSDYRREINSDYR, så
        dere må bare satse på at det funker, noe det har gjort i 100 år nå.
        Lurer på om dette et være et greit frampek til et problem for
        morgendagen?
      </p>
    </>
  );
}
