import { useState } from "react";
import "./personalize.css";

const COLORS = ["#6d4aff", "#4f9bff", "#e879b9", "#8fd14f", "#ff9f1c", "#12103a"];
const AVATARS = ["logo", "bot", "woman", "man"];

/* ---------- small reusable bits ---------- */
function Icon({ children }) {
  return <span className="pz-icon">{children}</span>;
}

/* Asli photo lagani ho to yahan path likh dein, jaise "/avatars/woman.jpg"
   (file public/avatars/ folder me rakhein). Khali rahe to neeche ka illustrated chehra dikhega. */
const PHOTOS = { woman: "", man: "" };

const WOMAN = (
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <rect width="100" height="100" fill="#e6defc" />
    <path d="M23 52C19 20 37 7 52 7c18 0 31 15 26 47-1 16 3 26 5 38H19c4-12 6-26 4-40Z" fill="#1c120e" />
    <path d="M8 100c2-19 22-25 42-25s40 6 42 25Z" fill="#3b2f8f" />
    <path d="M38 77l12 15 12-15-6-2H44Z" fill="#fff" />
    <rect x="43" y="60" width="14" height="18" rx="6" fill="#d9966f" />
    <ellipse cx="50" cy="45" rx="19" ry="22" fill="#f0b48f" />
    <path d="M30 44C28 24 42 16 54 17c12 1 18 13 16 27-4-10-12-16-24-16-8 2-13 8-16 16Z" fill="#1c120e" />
    <path d="M38 40q5-3 9 0M53 40q4-3 9 0" stroke="#1c120e" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <ellipse cx="42.5" cy="46" rx="2.3" ry="2.7" fill="#1c120e" />
    <ellipse cx="57.5" cy="46" rx="2.3" ry="2.7" fill="#1c120e" />
    <circle cx="43.3" cy="45" r=".8" fill="#fff" />
    <circle cx="58.3" cy="45" r=".8" fill="#fff" />
    <circle cx="50" cy="34" r="1.4" fill="#d6246e" />
    <path d="M51 47l-1.5 5q1.5 1 3 0" stroke="#c97f5e" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    <path d="M43 56q7 6 14 0" stroke="#a8433a" strokeWidth="2" fill="none" strokeLinecap="round" />
    <circle cx="37" cy="53" r="3.5" fill="#f08f8a" opacity=".35" />
    <circle cx="63" cy="53" r="3.5" fill="#f08f8a" opacity=".35" />
    <circle cx="31" cy="55" r="2" fill="#f5c542" />
    <circle cx="69" cy="55" r="2" fill="#f5c542" />
  </svg>
);

const MAN = (
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <rect width="100" height="100" fill="#d3e2f3" />
    <path d="M6 100c2-20 22-26 44-26s42 6 44 26Z" fill="#232a5c" />
    <path d="M39 75l11 13 11-13Z" fill="#fff" />
    <rect x="43" y="60" width="14" height="17" rx="6" fill="#c98860" />
    <ellipse cx="31" cy="48" rx="3" ry="5" fill="#d09068" />
    <ellipse cx="69" cy="48" rx="3" ry="5" fill="#d09068" />
    <ellipse cx="50" cy="45" rx="19" ry="22" fill="#d9a07a" />
    <path d="M31 50c0 20 11 26 19 26s19-6 19-26c-3 8-9 12-19 12s-16-4-19-12Z" fill="#1d1511" />
    <path d="M44 63q6 6 12 0q-6 2-12 0Z" fill="#fff" />
    <path d="M30 44C28 20 42 13 52 13c14 0 20 13 18 31-2-10-8-16-20-16-10 0-17 6-20 16Z" fill="#1d1511" />
    <path d="M37 40q5-3 10 0M53 40q5-3 10 0" stroke="#1d1511" strokeWidth="2" fill="none" strokeLinecap="round" />
    <ellipse cx="42.5" cy="46" rx="2.2" ry="2.6" fill="#1d1511" />
    <ellipse cx="57.5" cy="46" rx="2.2" ry="2.6" fill="#1d1511" />
    <circle cx="43.3" cy="45" r=".8" fill="#fff" />
    <circle cx="58.3" cy="45" r=".8" fill="#fff" />
    <path d="M50 47l-2 7q2 1.6 4 0" stroke="#b3704c" strokeWidth="1.3" fill="none" strokeLinecap="round" />
  </svg>
);

function Avatar({ type, size = 44 }) {
  const style = { width: size, height: size };
  if (type === "logo")
    return (
      <span className="pz-avatar pz-avatar--logo" style={style}>
        V
      </span>
    );
  if (type === "bot")
    return (
      <span className="pz-avatar pz-avatar--bot" style={style}>
        <i></i>
        <i></i>
      </span>
    );
  return (
    <span className="pz-avatar pz-avatar--human" style={style}>
      {PHOTOS[type] ? <img src={PHOTOS[type]} alt="" /> : type === "woman" ? WOMAN : MAN}
    </span>
  );
}

function Radio({ checked, label, onChange }) {
  return (
    <label className="pz-radio" onClick={onChange}>
      <span className={"pz-radio__dot" + (checked ? " is-on" : "")}></span>
      {label}
    </label>
  );
}

/* ---------- main component ---------- */
export default function Personalize() {
  const [size, setSize] = useState("Medium");
  const [position, setPosition] = useState("Bottom Right");
  const [color, setColor] = useState(COLORS[0]);
  const [avatar, setAvatar] = useState("logo");

  const [enabled, setEnabled] = useState(true);
  const [style, setStyle] = useState("ai");
  const [message, setMessage] = useState(
    "Hello! 👋 I'm Varikode. How can I help you today? You can ask about features, setup, or anything related to Varikode."
  );

  return (
    <div className="pz" style={{ "--pz-accent": color }}>

              {/* ================= LEFT CARD ================= */}
        <div className="pz-card">
          <div className="pz-card__top">
            <span className="pz-badge">🎨</span>
            <div>
              <h3>Customization Options</h3>
              <p>Make Varikode fit your website. Adjust size, alignment, color and avatar.</p>
            </div>
          </div>

          <div className="pz-art">
            {/* settings panel */}
            <div className="pz-panel">
              <div className="pz-row">
                <Icon>⤢</Icon>
                <div>
                  <h4>Widget Size</h4>
                  <div className="pz-chips">
                    {["Small", "Medium", "Large"].map((s) => (
                      <button
                        key={s}
                        className={"pz-chip" + (size === s ? " is-on" : "")}
                        onClick={() => setSize(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pz-row">
                <Icon>📍</Icon>
                <div>
                  <h4>Position</h4>
                  <div className="pz-chips">
                    {["Bottom Right", "Bottom Left"].map((p) => (
                      <button key={p} className="pz-chip pz-chip--radio" onClick={() => setPosition(p)}>
                        <span className={"pz-radio__dot" + (position === p ? " is-on" : "")}></span>
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pz-row">
                <Icon>💧</Icon>
                <div>
                  <h4>Theme Color</h4>
                  <div className="pz-swatches">
                    {COLORS.map((c) => (
                      <button
                        key={c}
                        aria-label={c}
                        className={"pz-swatch" + (color === c ? " is-on" : "")}
                        style={{ background: c }}
                        onClick={() => setColor(c)}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="pz-row">
                <Icon>👤</Icon>
                <div>
                  <h4>Avatar</h4>
                  <div className="pz-avatars">
                    {AVATARS.map((a) => (
                      <button
                        key={a}
                        className={"pz-avatar-btn" + (avatar === a ? " is-on" : "")}
                        onClick={() => setAvatar(a)}
                      >
                        <Avatar type={a} size={34} />
                      </button>
                    ))}
                    <button className="pz-plus">+</button>
                  </div>
                </div>
              </div>
            </div>

            {/* live preview */}
            <div className="pz-preview">
              <div className={"pz-pill pz-pill--" + size.toLowerCase()}>
                <span className="pz-pill__ring">
                  <Avatar type={avatar} size={32} />
                </span>
                <span className="pz-pill__text">Ask Varikode AI...</span>
                <span className="pz-pill__go">›</span>
              </div>

              <svg className="pz-arrow" viewBox="0 0 110 50" fill="none">
                <path d="M4 40 C 30 52, 70 40, 100 12" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                <path d="M88 10 L102 10 L100 24" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>

              <div className={"pz-bubble " + (position === "Bottom Left" ? "is-left" : "is-right")}>
                <Avatar type={avatar} size={46} />
              </div>
            </div>
          </div>
        </div>

        {/* ================= RIGHT CARD ================= */}
        <div className="pz-card">
          <div className="pz-card__top">
            <span className="pz-badge">💬</span>
            <div>
              <h3>Custom First Message</h3>
              <p>Set a warm welcome message that greets your visitors.</p>
            </div>
          </div>

          <div className="pz-art pz-art--form">
            <div className="pz-panel pz-panel--form">
              <div className="pz-form-head">
                <h4>
                  <span className="pz-mini">💬</span> First Message
                </h4>
                <button
                  className={"pz-toggle" + (enabled ? " is-on" : "")}
                  onClick={() => setEnabled(!enabled)}
                  aria-label="Toggle first message"
                >
                  <span></span>
                </button>
              </div>

              <p className="pz-label">Choose a message style:</p>
              <div className="pz-radios">
                <Radio checked={style === "ai"} label="AI Generated" onChange={() => setStyle("ai")} />
                <Radio checked={style === "custom"} label="Custom" onChange={() => setStyle("custom")} />
              </div>

              <div className="pz-textbox">
                <textarea
                  value={message}
                  maxLength={200}
                  readOnly={style === "ai"}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <span className="pz-count">{message.length}/200</span>
              </div>

              <button className="pz-save">💾 Save Changes</button>
            </div>

            <div className="pz-chat">
              <div className="pz-chat__bar">
                <Avatar type="bot" size={34} />
                <div>
                  <strong>Varikode AI</strong>
                  <small>
                    <i></i> Online
                  </small>
                </div>
                <span className="pz-chat__min">—</span>
              </div>
              <div className="pz-chat__body">
                {enabled && <div className="pz-msg">{message}</div>}
                <time>10:24 AM</time>
              </div>
              <div className="pz-chat__input">
                <input placeholder="Type a message..." readOnly />
                <button>➤</button>
              </div>
            </div>
          </div>
        </div>
    </div>
  );
}