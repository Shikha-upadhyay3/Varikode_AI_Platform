import "./chatleads.css";

function Bot({ size = 28 }) {
  return (
    <span className="cl-bot" style={{ width: size, height: size }}>
      <i></i>
      <i></i>
    </span>
  );
}

export default function ChatLeads() {
  return (
    <div className="cl">
      {/* ================= CHAT HISTORY ================= */}
      <div className="cl-card">
        <div className="cl-top">
          <span className="cl-badge">💬</span>
          <div>
            <h3>Chat history</h3>
            <p>See what your customers are asking, as it happens.</p>
          </div>
        </div>

        <div className="cl-art cl-art--mint">
          <div className="cl-notify">
            <Bot size={24} />
            <span className="cl-arrow">→</span>
            <span>✉️</span>
            <b>You have a new conversation!</b>
          </div>

          <div className="cl-mail">
            <div className="cl-mail__head">
              <strong>You have a new conversation.</strong>
              <div className="cl-from">
                <Bot size={22} />
                <span>
                  <b>Varikode AI</b> noreply@varikode.com
                  <br />
                  To: Me
                </span>
              </div>
            </div>

            <div className="cl-thread">
              <p className="cl-msg cl-msg--user">What is your price?</p>
              <div className="cl-row">
                <Bot size={26} />
                <p>Our plans start free. Would you like me to share the details?</p>
              </div>
              <p className="cl-msg cl-msg--user">Do you build Shopify stores?</p>
              <div className="cl-row">
                <Bot size={26} />
                <p>Yes, we build websites, Shopify stores and custom applications. What do you need?</p>
              </div>
              <p className="cl-msg cl-msg--user">Thanks.</p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= LEADS ================= */}
      <div className="cl-card">
        <div className="cl-top">
          <span className="cl-badge">🎯</span>
          <div>
            <h3>Leads in one place</h3>
            <p>Keep interested visitors together and contact them.</p>
          </div>
        </div>

        <div className="cl-art cl-art--orange">
          <div className="cl-notify">
            <span>🎯</span>
            <b>New lead received</b>
          </div>

          <div className="cl-lead">
            <div className="cl-lead__head">
              <strong>New Lead</strong>
              <span className="cl-tick">✓</span>
            </div>

            <div className="cl-lead__main">
              <span className="cl-ring">🎯</span>
              <div>
                <h4>Interested!</h4>
                <p>A visitor wants a Shopify store.</p>
              </div>
            </div>

            <ul className="cl-list">
              <li><span className="cl-tick">✓</span> Question saved</li>
              <li><span className="cl-tick">✓</span> Contact details shared</li>
              <li><span className="cl-tick">✓</span> Ready to follow up</li>
            </ul>

            <button type="button" className="cl-btn">Contact lead →</button>
          </div>
        </div>
      </div>
    </div>
  );
}