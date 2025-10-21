import { useEffect } from "react";
import { twMerge } from "tailwind-merge";

interface KeyBoardProps {
  guessedLetters: string[];
  setGuessLetters: (letters: string[]) => void;
  wordToGuess: string;
  incorrectLetters: string[];
  isLoser: boolean;
  isWiner: boolean;
  onEnter: () => void;
}
const KeyBoard = (props: KeyBoardProps) => {
  const {
    guessedLetters,
    setGuessLetters,
    wordToGuess,
    incorrectLetters,
    isLoser,
    isWiner,
    onEnter,
  } = props;
  const KEYS = "abcdefghijklmnopqrstuvwxyz".split("");

  const addGuessedLetter = (letter: string) => {
    if (guessedLetters.includes(letter) || isWiner || isLoser) return;
    setGuessLetters([...guessedLetters, letter]);
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        e.preventDefault();
        onEnter();
        setGuessLetters([]);
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;

      const key = e.key.toLowerCase();
      if (!KEYS.includes(key)) return;

      e.preventDefault();
      return addGuessedLetter(key);
    };

    document.addEventListener("keydown", handler);

    return () => {
      document.removeEventListener("keydown", handler);
    };
  }, [guessedLetters]);

  const correctLetters = guessedLetters.filter((letter) =>
    wordToGuess.includes(letter)
  );

  return (
    <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-9 gap-4 max-w-5xl mx-auto my-8 px-4 sm:px-6 md:px-8 mb-6">
      {KEYS.map((key) => {
        const isActive = correctLetters.includes(key);
        const isInactive = incorrectLetters.includes(key);
        return (
          <button
            key={key}
            onClick={() => {
              addGuessedLetter(key);
              console.log("lw4eijhtgvnaqiuh");
            }}
            disabled={isActive || isInactive || isLoser || isWiner}
            className={twMerge(
              "p-2 text-lg border rounded-md font-bold uppercase transition-colors",
              isInactive &&
                "bg-gray-300 border-gray-600 text-gray-100 cursor-not-allowed",
              isActive && "bg-blue-300 border-gray-600 text-gray-100",
              !isActive && !isInactive && "border-sky-400 hover:bg-gray-700"
            )}
          >
            {key}
          </button>
        );
      })}
    </div>
  );
};

export default KeyBoard;
