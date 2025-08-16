import React from "react";
import clsx from "clsx";
import ReactConfetti from "react-confetti";
import { languages } from "./Components/languages";
import { getFarewellText, getRandomWord } from "./Components/utils";

export default function App() {
  const [currentWord, setCurrentWord] = React.useState(() => getRandomWord());
  const [guessedLetters, setGuessedLeters] = React.useState([]);
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  const wrongGuessCount = guessedLetters.filter(
    (letter) => !currentWord.includes(letter),
  ).length;
  const isGameWon = currentWord
    .split("")
    .every((letter) => guessedLetters.includes(letter));
  const isGameLost = wrongGuessCount >= languages.length - 1;
  const isGameOver = isGameWon || isGameLost;
  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1];
  const isLastGuessedWrong = lastGuessedLetter && !currentWord.includes(lastGuessedLetter);

  function startNewGame() {
    setCurrentWord(getRandomWord());
    setGuessedLeters([]);
  }

  function addGuessedLetter(letter) {
    setGuessedLeters((prevLetters) =>
      prevLetters.includes(letter) ? prevLetters : [...prevLetters, letter],
    );
  }

  const currentWordElements = currentWord.split("").map((char, index) => {
    const charClassName = clsx("character", isGameLost && !guessedLetters.includes(char) && "missed-letter")

    return (
      <span key={index} className={charClassName}>
        {guessedLetters.includes(char) || isGameOver ? char.toUpperCase() : ""}
      </span>
    );
  });

  const keyboardElements = alphabet.split("").map((char) => {
    const isGuessed = guessedLetters.includes(char);
    const isCorrect = isGuessed && currentWord.includes(char);
    const isWrong = isGuessed && !currentWord.includes(char);
    const className = clsx({
      correct: isCorrect,
      wrong: isWrong,
    });

    return (
      <button
        key={char}
        className={className}
        disabled={isGameOver}
        onClick={() => addGuessedLetter(char)}
      >
        {char.toUpperCase()}
      </button>
    );
  });

  const languagesElements = languages.map((language, index) => {
    const styles = {
      backgroundColor: language.backgroundColor,
      color: language.color,
    };

    const className = clsx("chip", index < wrongGuessCount ? "lost" : "");

    return (
      <span style={styles} key={language.name} className={className}>
        {language.name}
      </span>
    );
  });

  const gameStatusClass = clsx("game-status", {
    won: isGameWon,
    lost: isGameLost,
    farewell: !isGameOver && isLastGuessedWrong,
  });

  function renderGameStatus() {
    if (!isGameOver && isLastGuessedWrong) {
      return (
        <p>{getFarewellText(languages[wrongGuessCount - 1].name)}</p>
      )
    }
    if (isGameWon) {
      return (
        <>
          <p>You win!</p>
          <p>Well done!🎉</p>
        </>
      )
    }
    if (isGameLost) {
      return (
        <>
          <p>Game over!</p>
          <p>You lose! Better start learning Assembly 😭</p>
        </>
      )
    }
  }

  return (
    <main>
      {isGameWon && <ReactConfetti recycle={false} numberOfPieces={5000}/>}
      <header>
        <h1 className="game-header">Assembly Game</h1>
        <p className="game-description">
          Guess the word in under 8 attemps to keep the programming world safe
          from Assembly!
        </p>
      </header>

      <section className={gameStatusClass}>
        {renderGameStatus()}
      </section>

      <section className="language-chips">{languagesElements}</section>

      <section className="word">{currentWordElements}</section>

      <section className="keyboard">{keyboardElements}</section>

      {isGameOver && <button className="new-game-btn" onClick={startNewGame}>New Game</button>}
    </main>
  );
}

