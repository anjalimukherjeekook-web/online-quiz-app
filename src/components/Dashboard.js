
function Dashboard({ email, onStartQuiz, onLogout }) {
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>QuizMaster</h1>

        <div>
          <span>Welcome, {email}</span>
          <button onClick={onLogout}>Logout</button>
        </div>
      </header>

      <div className="dashboard-content">
        <h2>Dashboard</h2>
        <p>Welcome to your personal learning dashboard!</p>

        <div className="dashboard-cards">
          <div className="dashboard-card">
            <h3>Total Questions</h3>
            <h2>5</h2>
          </div>

          <div className="dashboard-card">
            <h3>Quizzes Completed</h3>
            <h2>0</h2>
          </div>

          <div className="dashboard-card">
            <h3>Best Score</h3>
            <h2>0 / 5</h2>
          </div>
        </div>

        <div className="quiz-section">
          <h2>Ready to Test Your Knowledge?</h2>
          <p>Challenge yourself with our interactive quiz.</p>
          <button onClick={onStartQuiz}>Start Quiz</button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
