import './HomePage.css';

function HomePage({ onStart }) {
  return (
    <div className="home-page">
      <div className="hero">
        <div className="hero-bg-orb orb-1" />
        <div className="hero-bg-orb orb-2" />
        <div className="hero-bg-orb orb-3" />
        
        <div className="hero-content">
          <div className="hero-badge">MBTI Personality Test</div>
          <h1 className="hero-title">
            发现你的<span className="gradient-text">人格密码</span>
            <span className="hero-subtitle-line">根据测试结果推荐书籍</span>
          </h1>
          <p className="hero-subtitle">
            基于荣格心理学理论，通过60道精心设计的题目，<br />
            深入探索你的性格特质，解锁专属的精神世界推荐。
          </p>
          
          <div className="hero-features">
            <div className="feature-item">
              <span className="feature-icon">🧠</span>
              <span>16种人格类型</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📚</span>
              <span>书籍推荐</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🎬</span>
              <span>电影推荐</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🏃</span>
              <span>运动推荐</span>
            </div>
          </div>

          <button className="start-btn" onClick={onStart}>
            <span className="start-btn-text">开始测试</span>
            <span className="start-btn-arrow">→</span>
          </button>
          
          <p className="hero-note">
            约需 5-8 分钟 · 60道题 · 无需注册
          </p>
        </div>
      </div>

      <div className="info-section">
        <h2>什么是 MBTI？</h2>
        <p>
          MBTI（Myers-Briggs Type Indicator）是基于荣格心理学理论发展而来的人格评估工具。
          它通过四个维度——<strong>外向/内向 (E/I)</strong>、<strong>实感/直觉 (S/N)</strong>、
          <strong>思考/情感 (T/F)</strong>、<strong>判断/感知 (J/P)</strong>——
          组合成16种人格类型，帮助你更好地理解自己的思维模式和行为偏好。
        </p>
        <div className="dimension-grid">
          <div className="dimension-card">
            <div className="dim-icon">⚡</div>
            <h4>E / I 维度</h4>
            <p>外向 (Extraversion) vs 内向 (Introversion)<br/>你从哪里获取能量？</p>
          </div>
          <div className="dimension-card">
            <div className="dim-icon">🔍</div>
            <h4>S / N 维度</h4>
            <p>实感 (Sensing) vs 直觉 (Intuition)<br/>你如何接收信息？</p>
          </div>
          <div className="dimension-card">
            <div className="dim-icon">⚖️</div>
            <h4>T / F 维度</h4>
            <p>思考 (Thinking) vs 情感 (Feeling)<br/>你如何做决定？</p>
          </div>
          <div className="dimension-card">
            <div className="dim-icon">🧭</div>
            <h4>J / P 维度</h4>
            <p>判断 (Judging) vs 感知 (Perceiving)<br/>你如何应对外部世界？</p>
          </div>
        </div>
      </div>

      <footer className="home-footer">
        <p className="footer-credit">EthanX. AI开发</p>
        <p>基于心理学理论 · 仅供参考娱乐</p>
      </footer>
    </div>
  );
}

export default HomePage;
