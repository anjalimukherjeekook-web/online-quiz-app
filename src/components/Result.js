
function Result({ score, totalQuestions, onRestart }) {
  return (
    <div className="result">
      <h2>Quiz Completed!</h2>
      <h3>Your Score: {score} / {totalQuestions}</h3>
      <button onClick={onRestart}>Try Again</button>
    </div>
  );
}

export default Result;
