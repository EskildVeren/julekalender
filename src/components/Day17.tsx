import { useState } from "react";

export default function Day16() {
  const [solved, setSolved] = useState(false);
  const [userInput, setUserinput] = useState("");
  const [toy, setToy] = useState(userInput);
  const onsSubmit = () => {
    if (userInput.length < 3) return;
    setToy(userInput);
    setSolved(true);
  };

  return (
    <>
      <h1>Dag 17: Den første leken</h1>
      <p>
        Maskinene durer og går. Likevel står alvene der og gjør ingenting.
        Nissen klør seg undernde i skjegget, før han spør om hvorfor alvene ikke
        jobber. Alvene svarer at de ikke vet hvilken leke de skal lage først.
        Den første leken vil utrette magi over alle barn, som påvirker deres
        generasjon. Millennials fikk blant annet tomadachi og jojoer. Gen Z
        hadde Nintendo DS, Fidget Spinners og Littlest Petshop
      </p>
      <p>
        Hvilken leke bør alvene lage for å påvirke neste generasjon best mulig?
      </p>
      <label>
        Leke (plural)
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserinput(e.target.value)}
          placeholder="Hemmelig kode"
        />
      </label>

      <button onClick={onsSubmit}>Svar</button>
      {solved ? <SolvedText toy={toy} /> : " "}
    </>
  );
}

function SolvedText({ toy }: { toy: string }) {
  return (
    <>
      <p>Selvfølgelig er {toy} den beste gaven!</p>
      <p>
        Med {toy} vil ingen barn være respektløse mot sine foreldre.
        Påvirkningen {toy} gir vil gjøre at denne generasjonen vil være den som
        bringer fred på jord, samt at ingen går sultne. Men vær på vakt. Mens{" "}
        {toy} vil gi noen generasjoner med velstand, vil det også bringe en pakt
        mellom mennesker og geiter. Geitene vil ikke godta at menneskene
        regjerer for lenge, siden de også vil ha makt. Om 100 år vil geitene ta
        makta i Europa og Geitenissen vil gjøre Julenissen arbeidsløs. Den tid,
        den sorg. Gaven er valgt og kan ikke byttes siden alvene har begynt med
        produksjonen av {toy}. Lykke til menneskeheten om 100 år, en tid der vi
        selvfølgelig skal være her
      </p>
    </>
  );
}
