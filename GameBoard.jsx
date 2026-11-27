
import Row from "./Row";

function GameBoard({ pastGuesses, currentGuess, results }) {
  return (
    <div className="game-board">
      {Array.from({ length: 6 }).map((_, index) => {
        let guess = "";
        let result = null;

        if (index < pastGuesses.length) {
          guess = pastGuesses[index];
          result = results[index];
        } else if (index === pastGuesses.length) {
          guess = currentGuess;
        }

        return (
          <Row
            key={index}
            guess={guess}
            result={result}
          />
        );
      })}
    </div>
  );
}

export default GameBoard;
