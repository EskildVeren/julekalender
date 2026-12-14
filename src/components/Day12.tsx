import { useState } from "react";

export default function Day12() {
  const [solved, setSolved] = useState(false);
  const [text, setText] = useState("");
  const code = "alvinator_3000";
  const onsSubmit = () => {
    if (text.toLowerCase() == code.toLowerCase()) {
      setSolved(true);
    }
  };

  return (
    <>
      <h2>Dag 12: Hvor komme alver fra?</h2>
      <p>
        Nissen har fundert lenge på hvordan han kan løse alvekrisen. Etter mange
        år på Nordpolen har nissen glemt hvordan alvene kom til. Du prøver å
        fortelle han om blomsten og bien, men det vil han ikke ha noe av. Dette
        var ikke det han lærte når han gikk på nisseskolen. Læreren hans var
        glad i å skrive notiser på lapper, og veldig glad i tallet 12
      </p>
      <p>Kan du hjelpe nissen finne ut hvordan man lager alver?</p>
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
      <p>Julenissen hopper opp og roper EUREKA!</p>
      <p>
        Han frinner fram en støvete brun bok. Støvet blåses av i en sky som flyr
        utover rommet. Han blar til en side i boka der det står om AVLINATOR
        3000, herfra aalvinatoren. Nissen ber deg komme tilbake i morgen så han
        får tid til å sette opp maskinen
      </p>
    </>
  );
}
