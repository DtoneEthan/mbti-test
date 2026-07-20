import { useState } from 'react';
import questions from '../data/questions';
import './QuestionPage.css';

function QuestionPage({ onComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [direction, setDirection] = useState('forward');

  const totalQuestions = questions.length;
  const progress = ((currentQuestion) / totalQuestions) * 100;
  const q = questions[currentQuestion];

  const handleSelect = (optionIndex) => {
    setSelectedOption(optionIndex);
  };

  const handleNext = () => {
    if (selectedOption === null) return;
    
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = {
      questionId: q.id,
      dimension: q.dimension,
      score: q.options[selectedOption].score,
    };
    
    setDirection('forward');
    
    if (currentQuestion < totalQuestions - 1) {
      setAnswers(newAnswers);
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
    } else {
      onComplete(newAnswers);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setDirection('backward');
      setCurrentQuestion(currentQuestion - 1);
      setSelectedOption(answers[currentQuestion - 1] ? q.options.findIndex(
        (opt) => opt.score === answers[currentQuestion - 1].score
      ) : null);
    }
  };

  const dimensionLabel = {
    EI: 'E/I 维度',
    SN: 'S/N 维度',
    TF: 'T/F 维度',
    JP: 'J/P 维度',
  };

  return (
    <div className="question-page">
      <div className="question-container">
        {/* 进度条 */}
        <div className="progress-section">
          <div className="progress-info">
            <span className="progress-text">
              第 {currentQuestion + 1} / {totalQuestions} 题
            </span>
            <span className="dimension-tag">
              {dimensionLabel[q.dimension]}
            </span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* 题目卡片 */}
        <div className={`question-card ${direction}`} key={currentQuestion}>
          <div className="question-number">
            Q{currentQuestion + 1}
          </div>
          <h2 className="question-text">{q.text}</h2>
          <div className="options">
            {q.options.map((option, index) => (
              <button
                key={index}
                className={`option-btn ${selectedOption === index ? 'selected' : ''}`}
                onClick={() => handleSelect(index)}
              >
                <span className="option-indicator">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="option-text">{option.text}</span>
                {selectedOption === index && (
                  <span className="check-mark">✓</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* 导航按钮 */}
        <div className="nav-buttons">
          <button 
            className="nav-btn prev-btn"
            onClick={handlePrev}
            disabled={currentQuestion === 0}
          >
            ← 上一题
          </button>
          <button 
            className={`nav-btn next-btn ${selectedOption !== null ? 'active' : ''}`}
            onClick={handleNext}
            disabled={selectedOption === null}
          >
            {currentQuestion === totalQuestions - 1 ? '查看结果 ✨' : '下一题 →'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default QuestionPage;
