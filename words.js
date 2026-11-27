
export const WORD_LIST = [
    "APPLE",
    "BRAIN",
    "CHAIR",
    "DREAM",
    "EARTH",
    "FLAME",
    "GRAPE",
    "HOUSE",
    "JUICE",
    "KNIFE",
    "LEMON",
    "MONEY",
    "NIGHT",
    "OCEAN",
    "PLANT",
    "QUEEN",
    "RIVER",
    "SMILE",
    "TRAIN",
    "WATER"
  ];
  
  export const SOLUTIONS = [
    "APPLE",
    "BRAIN",
    "CHAIR",
    "DREAM",
    "EARTH",
    "FLAME",
    "GRAPE",
    "HOUSE",
    "LEMON",
    "OCEAN",
    "PLANT",
    "RIVER",
    "SMILE",
    "TRAIN",
    "WATER"
  ];
  
  // Evaluate each letter using Wordle rules.
  export function evaluateGuess(guess, solution) {
    const result = Array(5).fill("absent");
    const remaining = solution.split("");
  
    // First pass: identify correct positions.
    for (let i = 0; i < 5; i++) {
      if (guess[i] === solution[i]) {
        result[i] = "correct";
        remaining[i] = null;
      }
    }
  
    // Second pass: identify letters in the wrong positions.
    for (let i = 0; i < 5; i++) {
      if (result[i] === "correct") continue;
  
      const index = remaining.indexOf(guess[i]);
  
      if (index !== -1) {
        result[i] = "present";
        remaining[index] = null;
      }
    }
  
    return result;
  }
  