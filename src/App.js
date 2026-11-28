
import './App.css';
import { useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate
} from 'react-router-dom';

import Question from './components/Question';
import Options from './components/Options';
import Result from './components/Result';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import questions from './data/questions';

function QuizApp() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [userEmail, setUserEmail] = useState('');

  const navigate = useNavigate();

  function handleLogin(email) {
    setUserEmail(email);
    navigate('/dashboard');
  }

  function handleLogout() {
    setUserEmail('');
    setCurrentQuestion(0);
    setScore(0);
    setSelectedOption(null);
    navigate('/');
  }

  function startQuiz() {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedOption(null);
    navigate('/quiz');
  }

  function selectAnswer(option) {
    setSelectedOption(option);

    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
  }

  function nextQuestion() {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
    } else {
      navigate('/result');
    }
  }

  function restartQuiz() {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedOption(null);
    navigate('/dashboard');
  }

  return (
    <Routes>
      <Route
        path="/"
        element={<Login onLogin={handleLogin} />}
      />

      <Route
        path="/dashboard"
        element={
          <Dashboard
            email={userEmail}
            onStartQuiz={startQuiz}
            onLogout={handleLogout}
          />
        }
      />

      <Route
        path="/quiz"
        element={
          <div className="App">
            <h1>Question {currentQuestion + 1} of {questions.length}</h1>

            <Question question={questions[currentQuestion].question} />

            <Options
              options={questions[currentQuestion].options}
              onSelect={selectAnswer}
              selectedOption={selectedOption}
            />

            <button
              onClick={nextQuestion}
              disabled={selectedOption === null}
            >
              {currentQuestion + 1 === questions.length
                ? 'See Result'
                : 'Next Question'}
            </button>
          </div>
        }
      />

      <Route
        path="/result"
        element={
          <div className="App">
            <Result
              score={score}
              totalQuestions={questions.length}
              onRestart={restartQuiz}
            />
          </div>
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <QuizApp />
    </BrowserRouter>
  );
}

export default App;
