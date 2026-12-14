import "./flow.css";

const Line = ({ d, start, end }) => (
  <svg className="fx-line" viewBox="0 0 70 120" aria-hidden="true">
    <path d={d} />
    <circle cx="5" cy={start} r="5" />
    <circle cx="65" cy={end} r="5" />
  </svg>
);

export default function Flow() {
  return (
    <div className="fx">
      <div className="fx-col">
        <span className="fx-pill"><b>1</b> Add Your Knowledge</span>
        <div className="fx-card">
          <div className="fx-dots"><i /><i /><i /></div>
          <div className="fx-url">🌐 https://www.varikode.com <em>→</em></div>
          <div className="fx-site">
            <strong>Varikode AI</strong>
            <h4>Ask. Answer. Grow.</h4>
            <p>AI agent for your website</p>
            <span>Get Started →</span>
          </div>
        </div>
      </div>

      <div className="fx-col">
        <Line d="M5 90 H35 V30 H65" start="90" end="30" />
        <div className="fx-chat">
          <div className="fx-head">🤖 Varikode AI Assistant</div>
          <p className="fx-hello">Hello! How can I help you today?</p>
          <ul>
            <li>🔍 Our services</li>
            <li>🛍️ Shopify stores</li>
            <li>⚡ AI automation</li>
            <li>📞 Request a call back</li>
          </ul>
        </div>
        <span className="fx-pill"><b>2</b> Agent Answers Visitors</span>
      </div>

      <div className="fx-col">
        <Line d="M5 90 H35 V30 H65" start="90" end="30" />
        <span className="fx-pill"><b>3</b> View Your Leads</span>
        <div className="fx-card">
          <h4>New Lead ✅</h4>
          <div className="fx-lead">
            <div className="fx-ring">🎯</div>
            <p><strong>Interested!</strong>A visitor wants a Shopify store.</p>
          </div>
          <ul>
            <li>✅ Question saved</li>
            <li>✅ Contact details shared</li>
            <li>✅ Ready to follow up</li>
          </ul>
        </div>
      </div>
    </div>
  );
}