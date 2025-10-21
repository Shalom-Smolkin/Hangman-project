import { twMerge } from "tailwind-merge";

interface hangmanWordProps {
  wordToGuess: string;
  guessedLetters: string[];
  reveal: boolean;
}
const HangmanWord = (props: hangmanWordProps) => {
  const { wordToGuess, guessedLetters, reveal } = props;

  return (
    <div className="justify-center flex mt-6">
      {wordToGuess.split("").map((letter, index) => {
        return (
          <div
            key={index}
            className="border-b-8 border-black mx-3 justify-center flex h-24 w-24"
          >
            <div
              className={twMerge(
                "text-7xl",
                reveal && !guessedLetters.includes(letter)
                  ? "text-gray-700"
                  : ""
              )}
            >
              {guessedLetters.includes(letter) || reveal ? letter : ""}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default HangmanWord;
