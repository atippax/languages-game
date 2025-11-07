"use client";
import { useState } from "react";
import { Word } from "../../classes/word";
import { randomIndex } from "@/util";
import { listWord } from "@/word-list";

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
export default function OOPApp() {
  const [typing, setTyping] = useState("");
  const [word, setWord] = useState(listWord[randomIndex(listWord)]);
  const [currentWord, setCurrentWord] = useState(() => new Word(word));
  function resetGame() {
    setTyping("");
    setWord(listWord[randomIndex(listWord)]);
    setCurrentWord(new Word(word));
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <div style={{ backgroundColor: "red", fontSize: 40, fontWeight: "bold" }}>
        {currentWord.remainWord(typing)}
      </div>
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
