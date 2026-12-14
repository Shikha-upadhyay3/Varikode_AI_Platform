import { useState } from "react";
import { useAuth } from "./AuthContext";
import "./auth.css";
import "./features.css";
import Flow from "./Flow";
import logo from "./assets/logo.svg";
import Setup from "./Setup";
import Personalize from "./Personalize";
import ChatLeads from "./ChatLeads";
import WhyVarikode from "./WhyVarikode";

export default function AuthPage() {
  const { signIn, signUp, signInWithGoogle, resetPassword } = useAuth();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const login = mode === "login";

  const clear = () => { setError(""); setInfo(""); };
  const show = (m) => { clear(); setMode(m); setOpen(true); window.scrollTo(0, 0); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    clear();
    setBusy(true);
    const { data, error } = login
      ? await signIn(email, password)
      : await signUp(email, password, fullName);
    setBusy(false);
    if (error) return setError(error.message);
    if (!login && !data.session) {
      setInfo("Your account has been created. Please check your email to confirm it, then log in.");
    }
  };

  const handleGoogle = async () => {
    clear();
    if (!signInWithGoogle) return setError("Google login is not set up yet.");
    const { error } = await signInWithGoogle();
    if (error) setError(error.message);
  };

  const handleForgot = async () => {
    clear();
    if (!email) return setError("Enter your email first, then click Forgot password.");
    if (!resetPassword) return setError("Password reset is not set up yet.");
    const { error } = await resetPassword(email);
    if (error) setError(error.message);
    else setInfo("Password reset link sent. Check your email.");
  };

  return (
    <div className="auth-shell">
      <nav className="va-nav">
        <a href="https://www.varikode.com/" aria-label="Varikode Technology website" style={{ display: "inline-flex" }}>
          <img src={logo} alt="Varikode Technology" />
        </a>
        <div>
          <a href="#how">How it works</a>
          <button type="button" className="va-link dark-text" onClick={() => show("login")}>Login</button>
          <button type="button" className="va-btn dark" onClick={() => show("signup")}>Sign Up for Free</button>
        </div>
      </nav>

      <header className={open ? "va-hero open" : "va-hero"}>
        <div>
          <h1>AI Agent for your website</h1>
          <p className="va-lead">
            Varikode AI learns from your business information and answers
            visitor questions automatically.
          </p>
          <button type="button" className="va-btn blue wide" onClick={handleGoogle}>
            <span className="va-g">G</span> Sign Up with Google →
          </button>
          <button type="button" className="va-btn dark wide" onClick={() => show("signup")}>
            ✉ Sign Up with an email →
          </button>
          <p className="va-note">Free to start.</p>
          {!open && error && <p className="va-msg err">{error}</p>}
        </div>

        {open ? (
          <form className="va-card" onSubmit={handleSubmit}>
            <button type="button" className="va-link close" onClick={() => setOpen(false)}>Close</button>
            <h2>{login ? "Welcome back" : "Create your account"}</h2>
            {!login && (
              <input required placeholder="Full name" aria-label="Full name"
                value={fullName} onChange={(e) => setFullName(e.target.value)} />
            )}
            <input type="email" required placeholder="Email address" aria-label="Email address"
              value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type={showPw ? "text" : "password"} required minLength={6}
              placeholder="Password (min 6 characters)" aria-label="Password"
              value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="button" className="va-link" onClick={() => setShowPw(!showPw)}>
              {showPw ? "Hide password" : "Show password"}
            </button>
            {login && (
              <button type="button" className="va-link" onClick={handleForgot}>Forgot password?</button>
            )}
            {error && <p className="va-msg err">{error}</p>}
            {info && <p className="va-msg ok">{info}</p>}
            <button className="va-btn violet" disabled={busy}>
              {busy ? "Please wait…" : login ? "Log in" : "Sign up"}
            </button>
            <button type="button" className="va-link" onClick={() => show(login ? "signup" : "login")}>
              {login ? "New here? Sign up" : "Have an account? Log in"}
            </button>
          </form>
        ) : (
          <div className="va-site" aria-label="Chatbot preview">
            <div className="va-url">yourwebsite.com</div>
            <div className="va-bars">
              <i /><i /><i /><i />
              <div><b /><b /></div>
            </div>
            <div className="va-chat">
              <div className="va-head"><span>👩‍💼</span> AI Assistant</div>
              <p className="va-bubble user">What services do you offer?</p>
              <p className="va-bubble bot">
                We build websites, Shopify stores and custom applications. What do you need?
                <small>Varikode AI answered</small>
              </p>
            </div>
          </div>
        )}
      </header>

      <section id="how" className="vf">
        <h2>Features that help your business grow</h2>
        <p className="vf-sub">Varikode AI handles visitor questions so your team can focus on customers.</p>

        <div className="vf-big">
          <h3>Learns from your business content</h3>
          <p>Add your knowledge sources and the agent uses them to answer.</p>
          <Flow />
        </div>

        <div className="vf-grid">
          {/* Instant Setup + Knowledge Base */}
          <Setup onStart={() => show("signup")} />

          {/* Customization Options + Custom First Message */}
          <Personalize />

          {/* Chat history + Leads in one place */}
          <ChatLeads />
        </div>
      </section>

      <WhyVarikode />
    </div>
  );
}