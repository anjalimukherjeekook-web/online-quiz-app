
function Options({ options, onSelect, selectedOption }) {
  return (
    <div className="options">
      {options.map((option, index) => (
        <button
          key={index}
          onClick={() => onSelect(option)}
          disabled={selectedOption !== null}
          className={selectedOption === option ? "selected" : ""}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default Options;
