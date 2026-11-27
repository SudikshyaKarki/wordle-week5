
const KEY_ROWS = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACKSPACE"]
  ];
  
  function Keyboard({ onKeyPress, keyStatuses }) {
    return (
      <div className="keyboard">
        {KEY_ROWS.map((row, rowIndex) => (
          <div className="keyboard-row" key={rowIndex}>
            {row.map((key) => (
              <button
                key={key}
                className={`key ${keyStatuses[key] || ""} ${
                  key.length > 1 ? "wide-key" : ""
                }`}
                onClick={() => onKeyPress(key)}
              >
                {key === "BACKSPACE" ? "⌫" : key}
              </button>
            ))}
          </div>
        ))}
      </div>
    );
  }
  
  export default Keyboard;
  