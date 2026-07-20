import { useState, useEffect } from 'react';
import { calculateResult } from '../utils/calculator';
import personalityData from '../data/personality';
import './ResultPage.css';

function ResultPage({ answers, onRestart }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [animateIn, setAnimateIn] = useState(false);

  const result = calculateResult(answers);
  const personality = personalityData[result.type];

  useEffect(() => {
    setTimeout(() => setAnimateIn(true), 100);
  }, []);

  if (!personality) {
    return (
      <div className="result-page">
        <div className="error-container">
          <h2>无法识别的人格类型</h2>
          <p>请重新测试</p>
          <button className="restart-btn" onClick={onRestart}>重新开始</button>
        </div>
      </div>
    );
  }

  const dimensionBars = [
    { label: '外向 (E)', value: result.scores.E, max: 15, left: 'E', right: 'I', leftLabel: '外向', rightLabel: '内向' },
    { label: '实感 (S)', value: result.scores.S, max: 15, left: 'S', right: 'N', leftLabel: '实感', rightLabel: '直觉' },
    { label: '思考 (T)', value: result.scores.T, max: 15, left: 'T', right: 'F', leftLabel: '思考', rightLabel: '情感' },
    { label: '判断 (J)', value: result.scores.J, max: 15, left: 'J', right: 'P', leftLabel: '判断', rightLabel: '感知' },
  ];

  return (
    <div className={`result-page ${animateIn ? 'visible' : ''}`}>
      <div className="result-container">
        {/* 头部 */}
        <div className="result-header">
          <div className="type-badge">{result.type}</div>
          <h1 className="type-name">{personality.name}</h1>
          <p className="type-title">{personality.title}</p>
        </div>

        {/* 维度条 */}
        <div className="dimensions-section">
          <h3>人格维度分析</h3>
          {dimensionBars.map((dim) => {
            const percentage = dim.value > 0 ? Math.round((dim.value / dim.max) * 100) : 0;
            const isLeft = percentage >= 50;
            return (
              <div key={dim.label} className="dimension-bar-group">
                <div className="dimension-labels">
                  <span className={`dim-left ${isLeft ? 'active' : ''}`}>
                    {dim.left} · {dim.leftLabel}
                  </span>
                  <span className={`dim-right ${!isLeft ? 'active' : ''}`}>
                    {dim.rightLabel} · {dim.right}
                  </span>
                </div>
                <div className="dimension-bar">
                  <div
                    className={`dimension-fill ${isLeft ? 'left' : 'right'}`}
                    style={{ 
                      width: `${percentage}%`,
                      marginLeft: isLeft ? '0' : 'auto'
                    }}
                  />
                </div>
                <div className="dimension-percentage">{percentage}%</div>
              </div>
            );
          })}
        </div>

        {/* Tab 导航 */}
        <div className="tabs">
          {[
            { key: 'overview', label: '📋 概述' },
            { key: 'books', label: '📚 书籍' },
            { key: 'movies', label: '🎬 电影' },
            { key: 'sports', label: '🏃 运动' },
          ].map(tab => (
            <button
              key={tab.key}
              className={`tab-btn ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 内容 */}
        <div className="tab-content">
          {activeTab === 'overview' && (
            <div className="overview-section">
              <div className="info-card">
                <h3>💡 性格描述</h3>
                <p>{personality.description}</p>
              </div>
              
              <div className="info-card">
                <h3>✨ 关键特质</h3>
                <div className="traits">
                  {personality.traits.map(trait => (
                    <span key={trait} className="trait-tag">{trait}</span>
                  ))}
                </div>
              </div>

              <div className="info-cards-row">
                <div className="info-card half">
                  <h3>💪 优势</h3>
                  <p>{personality.strengths}</p>
                </div>
                <div className="info-card half">
                  <h3>⚠️ 成长空间</h3>
                  <p>{personality.weaknesses}</p>
                </div>
              </div>

              <div className="info-card">
                <h3>🎯 适合职业</h3>
                <div className="traits">
                  {personality.career.map(c => (
                    <span key={c} className="career-tag">{c}</span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'books' && (
            <div className="recommendations">
              <h3>📚 为你推荐的书籍</h3>
              {personality.recommendations.books.map((book, i) => (
                <div key={i} className="rec-card">
                  <div className="rec-number">{i + 1}</div>
                  <div className="rec-info">
                    <h4>{book.title}</h4>
                    <p className="rec-author">{book.author}</p>
                    <p className="rec-reason">{book.reason}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'movies' && (
            <div className="recommendations">
              <h3>🎬 为你推荐的电影</h3>
              {personality.recommendations.movies.map((movie, i) => (
                <div key={i} className="rec-card">
                  <div className="rec-number">{i + 1}</div>
                  <div className="rec-info">
                    <h4>{movie.title}</h4>
                    <p className="rec-reason">{movie.reason}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'sports' && (
            <div className="recommendations">
              <h3>🏃 为你推荐的运动</h3>
              {personality.recommendations.sports.map((sport, i) => (
                <div key={i} className="rec-card">
                  <div className="rec-number">{i + 1}</div>
                  <div className="rec-info">
                    <h4>{sport.title}</h4>
                    <p className="rec-reason">{sport.reason}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 底部按钮 */}
        <div className="result-actions">
          <button className="restart-btn" onClick={onRestart}>
            🔄 重新测试
          </button>
          <button 
            className="share-btn"
            onClick={() => {
              const text = `我在MBTI测试中是 ${result.type} - ${personality.title}！来测测你的人格类型吧！`;
              if (navigator.share) {
                navigator.share({ title: 'MBTI人格测试', text });
              } else {
                navigator.clipboard.writeText(text);
                alert('已复制分享文案！');
              }
            }}
          >
            📤 分享结果
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResultPage;
