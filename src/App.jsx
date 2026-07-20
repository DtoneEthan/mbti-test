import { useState } from 'react';
import HomePage from './pages/HomePage';
import QuestionPage from './pages/QuestionPage';
import ResultPage from './pages/ResultPage';
import './App.css';

function App() {
  const [screen, setScreen] = useState('home'); // home | question | result
  const [answers, setAnswers] = useState(null);

  const handleStart = () => setScreen('question');
  
  const handleComplete = (answers) => {
    setAnswers(answers);
    setScreen('result');
  };

  const handleRestart = () => {
    setAnswers(null);
    setScreen('home');
  };

  return (
    <div className="app">
      {screen === 'home' && <HomePage onStart={handleStart} />}
      {screen === 'question' && <QuestionPage onComplete={handleComplete} />}
      {screen === 'result' && answers && (
        <ResultPage answers={answers} onRestart={handleRestart} />
      )}
    </div>
  );
}

export default App;
