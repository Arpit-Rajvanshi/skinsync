import { useState, useEffect } from "react";
import "./login.css";
import { apiLogin, apiSignup } from "./api";


const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size:  6 + Math.random() * 14,
  left:  Math.random() * 100,
  delay: Math.random() * 8,
  dur:   6 + Math.random() * 8,
  opacity: 0.15 + Math.random() * 0.25,
}));

const FEATURES = [
  { icon: "🔬", text: "AI Skin Analysis" },
  { icon: "📸", text: "Live Camera Detection" },
  { icon: "💄", text: "Beauty Matching" },
  { icon: "🧴", text: "Personalised Routine" },
];

export default function Login({ onLogin }) {
  const [isSignup,  setIsSignup]  = useState(false);
  const [name,      setName]      = useState("");
  const [username,  setUsername]  = useState("");
  const [password,  setPassword]  = useState("");
  const [showPass,  setShowPass]  = useState(false);
  const [focusing,  setFocusing]  = useState("");
  const [shake,     setShake]     = useState(false);
  const [mounted,   setMounted]   = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [apiError,  setApiError]  = useState("");

  useEffect(() => { setTimeout(() => setMounted(true), 80); }, []);

  const handleSubmit = async () => {
    if (!username || !password) {
      setShake(true);
      setTimeout(() => setShake(false), 600);
      return;
    }
    setLoading(true);
    setApiError("");
    try {
      const data = isSignup
        ? await apiSignup({ name, username, password })
        : await apiLogin({ username, password });
      localStorage.setItem("ss_token", data.token);
      localStorage.setItem("ss_user",  JSON.stringify(data.user));
      onLogin(data.user);
    } catch (err) {
      setApiError(err.message);
      setShake(true);
      setTimeout(() => setShake(false), 600);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lp-root">

      {/* ── Animated gradient orbs ── */}
      <div className="lp-orb lp-orb1" />
      <div className="lp-orb lp-orb2" />
      <div className="lp-orb lp-orb3" />

      {/* ── Floating particles ── */}
      {PARTICLES.map(p => (
        <span
          key={p.id}
          className="lp-particle"
          style={{
            width: p.size, height: p.size,
            left: `${p.left}%`,
            opacity: p.opacity,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
          }}
        />
      ))}

      {/* ── Split layout ── */}
      <div className={`lp-layout ${mounted ? "lp-mounted" : ""}`}>

        {/* LEFT — Branding */}
        <div className="lp-brand">
          <div className="lp-brand-inner">
            <div className="lp-logo-wrap">
              <span className="lp-logo-icon">✦</span>
              <span className="lp-logo-text">SkinSync AI</span>
            </div>
            <h1 className="lp-tagline">
              Your skin,<br />
              <em>understood.</em>
            </h1>
            <p className="lp-desc">
              Upload a selfie or use your live camera — our AI analyses your skin type
              in seconds and builds a personalised routine just for you.
            </p>
            <div className="lp-features">
              {FEATURES.map((f, i) => (
                <div key={i} className="lp-feature" style={{ animationDelay: `${0.3 + i * 0.1}s` }}>
                  <span className="lp-feature-icon">{f.icon}</span>
                  <span>{f.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — Card */}
        <div className="lp-card-wrap">
          <div className={`lp-card ${shake ? "lp-shake" : ""}`}>

            {/* Top glow line */}
            <div className="lp-card-glow" />

            <div className="lp-card-header">
              <h2 className="lp-card-title">
                {isSignup ? "Create account" : "Welcome back"}
              </h2>
              <p className="lp-card-sub">
                {isSignup
                  ? "Join thousands discovering their best skin"
                  : "Sign in to your SkinSync account"}
              </p>
            </div>

            {/* Tabs */}
            <div className="lp-tabs">
              <button
                className={`lp-tab ${!isSignup ? "active" : ""}`}
                onClick={() => setIsSignup(false)}
              >Sign In</button>
              <button
                className={`lp-tab ${isSignup ? "active" : ""}`}
                onClick={() => setIsSignup(true)}
              >Sign Up</button>
              <div className={`lp-tab-indicator ${isSignup ? "right" : "left"}`} />
            </div>

            {/* Inputs */}
            <div className="lp-fields">
              {isSignup && (
                <div className={`lp-field ${focusing === "name" ? "focused" : ""}`}>
                  <label>Full Name</label>
                  <input
                    placeholder="e.g. Vanshika Sharma"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    onFocus={() => setFocusing("name")}
                    onBlur={() => setFocusing("")}
                  />
                </div>
              )}

              <div className={`lp-field ${focusing === "user" ? "focused" : ""}`}>
                <label>Username</label>
                <input
                  placeholder="your_username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  onFocus={() => setFocusing("user")}
                  onBlur={() => setFocusing("")}
                  onKeyDown={e => e.key === "Enter" && handleSubmit()}
                />
              </div>

              <div className={`lp-field lp-field--pass ${focusing === "pass" ? "focused" : ""}`}>
                <label>Password</label>
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  onFocus={() => setFocusing("pass")}
                  onBlur={() => setFocusing("")}
                  onKeyDown={e => e.key === "Enter" && handleSubmit()}
                />
                <button
                  className="lp-eye"
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  tabIndex={-1}
                >{showPass ? "🙈" : "👁️"}</button>
              </div>

              {!isSignup && (
                <div className="lp-forgot">
                  <span>Forgot password?</span>
                </div>
              )}
            </div>

            {/* API error */}
            {apiError && (
              <p className="lp-api-error">{apiError}</p>
            )}

            <button className="lp-btn" onClick={handleSubmit} disabled={loading}>
              <span className="lp-btn-text">
                {loading ? "⏳ Please wait…" : isSignup ? "Create Account →" : "Sign In →"}
              </span>
              <div className="lp-btn-shine" />
            </button>

            <div className="lp-divider"><span>or continue with</span></div>

            <div className="lp-social">
              <button className="lp-social-btn">
                <span>🌐</span> Google
              </button>
              <button className="lp-social-btn">
                <span>🍎</span> Apple
              </button>
            </div>

          </div>

          {/* Bottom hint */}
          <p className="lp-bottom-hint">
            By continuing you agree to our <span>Terms</span> &amp; <span>Privacy Policy</span>
          </p>
        </div>
      </div>
    </div>
  );
}