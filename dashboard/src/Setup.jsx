import "./setup.css";

export default function Setup({ onStart }) {
  return (
    <>
      <article className="su">
        <div className="su-top">
          <span className="su-icon">⚡</span>
          <div>
            <h3>Instant Setup, No Coding Required</h3>
            <p>Grab your embed code and drop it into your site. That's all you need to get to work.</p>
          </div>
        </div>
        <div className="su-art">
          <div className="su-code">
            <div className="su-dots"><i /><i /><i /></div>
            <code>{'<script src="…/embed.js"></script>'}</code>
          </div>
          <div className="su-page">
            <strong>V</strong>
            <div><i /><i /><i /></div>
            <b>🖼️</b>
          </div>
          <span className="su-chip left">🌐 Any website</span>
          <span className="su-chip right">📋 Copy code</span>
          <button type="button" className="su-btn" onClick={onStart}>Get Started →</button>
        </div>
      </article>

      <article className="su">
        <div className="su-top">
          <span className="su-icon">📖</span>
          <div>
            <h3>Knowledge Base</h3>
            <p>Train Varikode with your own content. Add documents and Q&amp;A so it can answer with your knowledge.</p>
          </div>
        </div>
        <div className="su-art">
          <div className="su-tiles">
            <span>📤<br />Upload Document</span>
            <span>❓<br />Add FAQ</span>
          </div>
          <div className="su-bot">
            <span aria-hidden="true">🤖</span>
            <p>Hi there! 👋 I'm Varikode. How can I help you today?</p>
          </div>
          <button type="button" className="su-btn" onClick={onStart}>Explore Knowledge Base →</button>
        </div>
      </article>
    </>
  );
}