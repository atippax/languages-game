"use client";

import { useState } from "react";
import { randomIndex } from "../../util";
import { listWord } from "@/word-list";
import { Word } from "@/classes/word";

function Win(resetGame: VoidFunction) {
  return (
    <>
      <div>Correct</div>
      <button onClick={resetGame}>new random</button>
    </>
  );
}
function Lose(tryAgain: VoidFunction) {
  return (
    <>
      <div>Wrong</div>
      <button onClick={tryAgain}>Try Again</button>
    </>
  );
}
function SummaryView({
  currentWord,
  resetGame,
  tryAgain,
  typing,
}: {
  currentWord: Word;
  typing: string;
  resetGame: VoidFunction;
  tryAgain: VoidFunction;
}) {
  if (!currentWord.canBeCheck(typing)) return;
  if (currentWord.isCorrect(typing)) return Win(resetGame);
  return Lose(tryAgain);
}
export default function GuessWithMeaning() {
  const [typing, setTyping] = useState("");
  const [showHint, setShowHint] = useState(true);
  const [word, setWord] = useState(
    listWord.filter((x) => x.describe != null)[
      randomIndex(listWord.filter((x) => x.describe != null))
    ]
  );
  const [currentWord, setCurrentWord] = useState(() => new Word(word));
  function resetGame() {
    setTyping("");
    setWord(
      listWord.filter((x) => x.describe != null)[
        randomIndex(listWord.filter((x) => x.describe != null))
      ]
    );
    setCurrentWord(new Word(word));
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <div>
        show hinting
        <input
          type="checkbox"
          checked={showHint}
          onChange={() => setShowHint(!showHint)}
        ></input>
      </div>
      <div style={{ fontSize: 25, fontWeight: "bold" }}>
        {currentWord.getWord().describe}
        <br />
        มี {currentWord.getWord().word.length} ตัวอักษร
      </div>
      {showHint && (
        <div
          style={{ backgroundColor: "red", fontSize: 40, fontWeight: "bold" }}
        >
          {currentWord.remainWord(typing)}
        </div>
      )}
      <input
        value={typing}
        disabled={currentWord.canBeCheck(typing)}
        onChange={(e) => setTyping(e.target.value)}
      ></input>
      <SummaryView
        resetGame={resetGame}
        currentWord={currentWord}
        tryAgain={() => setTyping("")}
        typing={typing}
      />
    </div>
  );
}
