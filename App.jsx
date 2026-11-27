
import { useState, useEffect, useCallback } from "react";

import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";
import Modal from "./components/Modal";

import { WORD_LIST, SOLUTIONS, evaluateGuess } from "./data/words";

import "./App.css";

function App() {
  const [solutionWord, setSolutionWord] = useState(
    () => SOLUTIONS[Math.floor(Math.random() * SOLUTIONS.length)]
  );

  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [results, setResults] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");
  const [keyStatuses, setKeyStatuses] = useState({});

  const handleKeyPress = useCallback((key) => {
    if (gameStatus !== "IN_PROGRESS") return;

    if (key === "BACKSPACE") {
      setCurrentGuess((previous) => previous.slice(0, -1));
      return;
    }

    if (key === "ENTER") {
      submitGuess();
      return;
    }

    if (/^[A-Z]$/.test(key)) {
      setCurrentGuess((previous) =>
        previous.length < 5 ? previous + key : previous
      );
    }
  }, [gameStatus, currentGuess, pastGuesses, solutionWord]);

  const submitGuess = () => {
    if (currentGuess.length !== 5) return;

    if (!WORD_LIST.includes(currentGuess)) {
      alert("Word not found! Please enter a valid word.");
      return;
    }

    const evaluation = evaluateGuess(currentGuess, solutionWord);

    const updatedGuesses = [...pastGuesses, currentGuess];
    const updatedResults = [...results, evaluation];

    setPastGuesses(updatedGuesses);
    setResults(updatedResults);

    // Synchronize keyboard colors.
    setKeyStatuses((previous) => {
      const updated = { ...previous };

      currentGuess.split("").forEach((letter, index) => {
        const status = evaluation[index];
        const priority = {
          absent: 1,
          present: 2,
          correct: 3
        };

        if (
          !updated[letter] ||
          priority[status] > priority[updated[letter]]
        ) {
          updated[letter] = status;
        }
      });

      return updated;
    });

    if (currentGuess === solutionWord) {
      setGameStatus("WON");
    } else if (updatedGuesses.length === 6) {
      setGameStatus("LOST");
    }

    setCurrentGuess("");
  };

  // Listen for physical keyboard input.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        handleKeyPress("ENTER");
      } else if (event.key === "Backspace") {
        event.preventDefault();
        handleKeyPress("BACKSPACE");
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKeyPress(event.key.toUpperCase());
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyPress]);

  const restartGame = () => {
    const nextWord = SOLUTIONS.filter(
      (word) => word !== solutionWord
    );

    setSolutionWord(
      nextWord[Math.floor(Math.random() * nextWord.length)]
    );

    setCurrentGuess("");
    setPastGuesses([]);
    setResults([]);
    setKeyStatuses({});
    setGameStatus("IN_PROGRESS");
  };

  return (
    <div className="app">
      <header className="header">
        <h1>WORDLE</h1>
        <p>Guess the hidden five-letter word.</p>
      </header>

      <main>
        <GameBoard
          pastGuesses={pastGuesses}
          currentGuess={currentGuess}
          results={results}
        />

        <Keyboard
          onKeyPress={handleKeyPress}
          keyStatuses={keyStatuses}
        />
      </main>

      <Modal
        gameStatus={gameStatus}
        solutionWord={solutionWord}
        onRestart={restartGame}
      />
    </div>
  );
}

export default App;
