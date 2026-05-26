import { useEffect, useRef, useState } from "react";
import "./Home.css";

/* ── Animated counter hook ── */
function useCounter(target, duration = 1800, start = false) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const p = Math.min((ts - startTime) / duration, 1);
      setVal(Math.floor(p * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return val;
}

const STATS = [
  { value: 50000, suffix: "+", label: "Skin Analyses" },
  { value: 98,    suffix: "%", label: "Accuracy" },
  { value: 200,   suffix: "+", label: "Products Curated" },
  { value: 5,     suffix: " types", label: "Skin Types Detected" },
];

const FEATURES = [
  {
    icon: "🔬",
    title: "AI Skin Detection",
    desc: "OpenCV analyses brightness, saturation, and texture from your face photo to classify your exact skin type.",
    color: "#f472b6",
  },
  {
    icon: "📸",
    title: "Live Camera & Upload",
    desc: "Use your webcam for a real-time selfie or simply upload a photo — both feed the same powerful AI engine.",
    color: "#a78bfa",
  },
  {
    icon: "🧴",
    title: "Skincare Routines",
    desc: "Get a morning + night routine curated for your skin type — cleanser to sunscreen, in the right order.",
    color: "#34d399",
  },
  {
    icon: "💄",
    title: "Beauty Matching",
    desc: "AI detects your skin tone and recommends foundation shades, concealers, blush, lipstick and more.",
    color: "#fbbf24",
  },
  {
    icon: "💰",
    title: "Budget Filters",
    desc: "Filter every recommendation by price — under ₹500, ₹500–₹1000, ₹1000–₹2000, or premium picks.",
    color: "#60a5fa",
  },
  {
    icon: "✨",
    title: "15+ Curated Brands",
    desc: "From Minimalist and CeraVe to La Mer and Armani Beauty — real products, real prices, real reviews.",
    color: "#f87171",
  },
];

const HOW_IT_WORKS = [
  { step: "01", icon: "🤳", title: "Upload or Capture", desc: "Take a selfie or upload a clear face photo." },
  { step: "02", icon: "🧠", title: "AI Analyses Your Skin", desc: "OpenCV detects your skin type in seconds." },
  { step: "03", icon: "🛍️", title: "Get Recommendations", desc: "Receive products, routines, and beauty tips." },
  { step: "04", icon: "🎯", title: "Filter & Choose", desc: "Narrow down by price and category." },
];

const TESTIMONIALS = [
  { name: "Priya S.", skin: "Oily skin", quote: "Finally a tool that actually understands my oily T-zone!", avatar: "🧖‍♀️" },
  { name: "Ananya R.", skin: "Dry skin", quote: "The routine it gave me saved my winter skin — game changer.", avatar: "💆‍♀️" },
  { name: "Meera K.", skin: "Acne-prone", quote: "I love how it suggests non-comedogenic products automatically.", avatar: "🌸" },
];

export default function Home({ goToSkincare, goToBeauty }) {
  const statsRef   = useRef(null);
  const [statsVis, setStatsVis] = useState(false);

  /* Trigger counter animation when stats section scrolls into view */
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setStatsVis(true); },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const c0 = useCounter(STATS[0].value, 1800, statsVis);
  const c1 = useCounter(STATS[1].value, 1400, statsVis);
  const c2 = useCounter(STATS[2].value, 1600, statsVis);
  const c3 = useCounter(STATS[3].value,  900, statsVis);
  const counters = [c0, c1, c2, c3];

  return (
    <div className="hm-root">

      {/* ── BACKGROUND ORBS ── */}
      <div className="hm-orb hm-orb1" />
      <div className="hm-orb hm-orb2" />
      <div className="hm-orb hm-orb3" />

      {/* ════════════════════════════════
          HERO
      ════════════════════════════════ */}
      <section className="hm-hero">
        <div className="hm-hero-inner">

          <div className="hm-badge">✦ AI-Powered Skincare &amp; Beauty</div>

          <h1 className="hm-hero-title">
            Know Your Skin.<br />
            <span className="hm-hero-gradient">Love Your Look.</span>
          </h1>

          <p className="hm-hero-desc">
            Upload a selfie or use live camera detection — our AI analyses your face in seconds,
            identifies your skin type, and builds a personalized routine + product list just for you.
          </p>

          <div className="hm-cta-row">
            <button className="hm-cta-primary" onClick={goToSkincare}>
              <span>🧴</span>
              <span>Skincare Analysis</span>
              <div className="hm-cta-shine" />
            </button>
            <button className="hm-cta-secondary" onClick={goToBeauty}>
              <span>💄</span>
              <span>Beauty Matching</span>
            </button>
          </div>

          <div className="hm-hero-pills">
            {["OpenCV Face Detection","15+ Brands","Live Camera","Price Filters","5 Skin Types"].map((t,i) => (
              <span key={i} className="hm-pill">{t}</span>
            ))}
          </div>
        </div>

        {/* Right: floating skin-type cards */}
        <div className="hm-hero-visual">
          <div className="hm-skin-card hm-sk1">
            <span>💧</span><span>Oily Skin</span>
            <div className="hm-sk-bar"><div style={{width:"82%",background:"#60a5fa"}} /></div>
          </div>
          <div className="hm-skin-card hm-sk2">
            <span>🌵</span><span>Dry Skin</span>
            <div className="hm-sk-bar"><div style={{width:"65%",background:"#f59e0b"}} /></div>
          </div>
          <div className="hm-skin-card hm-sk3">
            <span>✨</span><span>Normal Skin</span>
            <div className="hm-sk-bar"><div style={{width:"90%",background:"#34d399"}} /></div>
          </div>
          <div className="hm-skin-card hm-sk4">
            <span>🌗</span><span>Combination</span>
            <div className="hm-sk-bar"><div style={{width:"74%",background:"#a78bfa"}} /></div>
          </div>
          <div className="hm-skin-card hm-sk5">
            <span>🔴</span><span>Acne-Prone</span>
            <div className="hm-sk-bar"><div style={{width:"58%",background:"#f87171"}} /></div>
          </div>
          {/* Central AI badge */}
          <div className="hm-ai-badge">
            <div className="hm-ai-ring" />
            <span className="hm-ai-icon">🤖</span>
            <span className="hm-ai-label">AI Engine</span>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          STATS
      ════════════════════════════════ */}
      <section className="hm-stats" ref={statsRef}>
        {STATS.map((s, i) => (
          <div key={i} className="hm-stat">
            <span className="hm-stat-num">
              {counters[i]}{s.suffix}
            </span>
            <span className="hm-stat-label">{s.label}</span>
          </div>
        ))}
      </section>

      {/* ════════════════════════════════
          ABOUT / INTRO
      ════════════════════════════════ */}
      <section className="hm-about">
        <div className="hm-section-tag">What is SkinSync AI?</div>
        <h2 className="hm-section-title">
          Your skin deserves a<br />
          <em>personalised expert.</em>
        </h2>
        <p className="hm-about-desc">
          SkinSync AI is a full-stack skincare and beauty assistant that uses computer vision
          to analyse your face. Unlike quiz-based apps, we look at real pixel data — skin brightness,
          oil saturation, texture variance — to give you a scientifically grounded skin type label
          and a curated list of products that actually match your skin.
        </p>
        <div className="hm-about-chips">
          <span>🧬 Computer Vision</span>
          <span>🐍 Python + OpenCV</span>
          <span>⚛️ React + Vite</span>
          <span>🟢 Node.js Backend</span>
        </div>
      </section>

      {/* ════════════════════════════════
          FEATURES
      ════════════════════════════════ */}
      <section className="hm-features">
        <div className="hm-section-tag">What We Offer</div>
        <h2 className="hm-section-title">Everything your skin needs</h2>
        <div className="hm-features-grid">
          {FEATURES.map((f, i) => (
            <div key={i} className="hm-feature-card" style={{ animationDelay: `${i * 80}ms` }}>
              <div className="hm-feature-icon-wrap" style={{ background: f.color + "22", borderColor: f.color + "44" }}>
                <span>{f.icon}</span>
              </div>
              <h3 style={{ color: f.color }}>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════
          HOW IT WORKS
      ════════════════════════════════ */}
      <section className="hm-how">
        <div className="hm-section-tag">The Process</div>
        <h2 className="hm-section-title">How it works</h2>
        <div className="hm-how-steps">
          {HOW_IT_WORKS.map((h, i) => (
            <div key={i} className="hm-how-step">
              <div className="hm-how-num">{h.step}</div>
              <div className="hm-how-icon">{h.icon}</div>
              <h3>{h.title}</h3>
              <p>{h.desc}</p>
              {i < HOW_IT_WORKS.length - 1 && <div className="hm-how-arrow">→</div>}
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════
          TESTIMONIALS
      ════════════════════════════════ */}
      <section className="hm-testimonials">
        <div className="hm-section-tag">Loved By Users</div>
        <h2 className="hm-section-title">Real people, real results</h2>
        <div className="hm-testi-grid">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="hm-testi-card">
              <div className="hm-testi-avatar">{t.avatar}</div>
              <p className="hm-testi-quote">"{t.quote}"</p>
              <div className="hm-testi-name">{t.name}</div>
              <div className="hm-testi-skin">{t.skin}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════
          FINAL CTA
      ════════════════════════════════ */}
      <section className="hm-final-cta">
        <div className="hm-final-orb" />
        <h2 className="hm-final-title">Ready to discover your skin?</h2>
        <p className="hm-final-desc">
          Upload a selfie in seconds and get your personalized skincare + beauty report — for free.
        </p>
        <div className="hm-cta-row">
          <button className="hm-cta-primary" onClick={goToSkincare}>
            <span>🧴</span><span>Start Skincare</span>
            <div className="hm-cta-shine" />
          </button>
          <button className="hm-cta-secondary" onClick={goToBeauty}>
            <span>💄</span><span>Start Beauty</span>
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="hm-footer">
        <span>✦ SkinSync AI</span>
        <span>Made with 💗 for your skin</span>
        <span>© 2025</span>
      </footer>

    </div>
  );
}