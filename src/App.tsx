import { useEffect, useState } from "react";
import word from "./wordList.json";
import HangmanDrawing from "./components/HangmanDrawing";
import HangmanWord from "./components/HangmanWord";
import KeyBoard from "./components/KeyBoard";
import { twMerge } from "tailwind-merge";

function App() {
  const getRandomWord = () => word[Math.floor(Math.random() * word.length)];

  const [wordToGuess, setWordToGuess] = useState(getRandomWord());
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);

  const getWord = () => {
    setWordToGuess(getRandomWord());
  };
  const incorrectLetters = guessedLetters.filter(
    (letter) => !wordToGuess.includes(letter)
  );
  const isLoser = incorrectLetters.length >= 6;
  const isWiner = wordToGuess
    .split("")
    .every((letter) => guessedLetters.includes(letter));

  return (
    <>
      <h1
        className={twMerge(
          "flex justify-center items-center text-4xl font-bold h-24 transition-opacity duration-1000 delay-300 opacity-0",
          (isLoser || isWiner) && "text-blue-300 opacity-100"
        )}
      >
        {isLoser && <span>Nice try - Refresh to try again</span>}
        {isWiner && <span>You Win!!! - Refresh to try again</span>}
      </h1>
      <HangmanDrawing numberOfincorrectLetters={incorrectLetters.length} />
      <HangmanWord
        wordToGuess={wordToGuess}
        guessedLetters={guessedLetters}
        reveal={isLoser}
      />
      <KeyBoard
        guessedLetters={guessedLetters}
        setGuessLetters={setGuessedLetters}
        wordToGuess={wordToGuess}
        incorrectLetters={incorrectLetters}
        isLoser={isLoser}
        isWiner={isWiner}
        onEnter={getWord}
      />
    </>
  );
}

export default App;
