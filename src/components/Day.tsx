import { useState } from "react";

function Day({ data }: { data: DayData }) {
  const [solved, setSolved] = useState(false);
  const [text, setText] = useState("");
  const solution = data.solution;
  const onsSubmit = () => {
    if (text == solution) {
      setSolved(true);
    }
  };

  return (
    <>
      <h1>
        Dag {data.day} - {data.title}
      </h1>
      <p>{data.background}</p>
      <p>{data.question}</p>
      <label>
        {data.solutionType}
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Hemmelig kode"
        />
      </label>

      <button onClick={onsSubmit}>Prøv {data.solutionType}</button>
      {solved ? <SolvedText data={data} /> : " "}
      <footer></footer>
    </>
  );
}

export type DayData = {
  day: number;
  title: string;
  background: string;
  question: string;
  solution: string;
  solutionType: string;
  solvedHeader: string;
  solvedContent: string;
};

function SolvedText({ data }: { data: DayData }) {
  return (
    <>
      <p>{data.solvedHeader}</p>
      <p>{data.solvedContent}</p>
    </>
  );
}

export default Day;
