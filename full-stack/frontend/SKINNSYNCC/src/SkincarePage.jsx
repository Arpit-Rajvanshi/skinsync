/* SkincarePage.jsx */
import { useState } from "react";
import { useAnalyze, PRICE_FILTERS, applyPriceFilter } from "./useAnalyze";
import ProductCard from "./ProductCard";
import CameraCapture from "./CameraCapture";
import "./SkincarePage.css";

const SKIN_META = {
  oily:        { emoji: "💧", color: "#60a5fa", label: "Oily" },
  dry:         { emoji: "🌵", color: "#f59e0b", label: "Dry" },
  combination: { emoji: "🌗", color: "#a78bfa", label: "Combination" },
  acne:        { emoji: "🔴", color: "#f87171", label: "Acne-Prone" },
  normal:      { emoji: "✨", color: "#34d399", label: "Normal" },
};

export default function SkincarePage({ sharedResult, setSharedResult, onBack, goToBeauty }) {
  const { preview, loading, error, pickImage, analyze, result } =
    useAnalyze(sharedResult, setSharedResult);

  const [priceFilter, setPriceFilter] = useState("all");
  const [activeTab,   setActiveTab]   = useState("products"); // products | routine
  const [inputMode,   setInputMode]   = useState("upload");   // upload | camera

  const products = applyPriceFilter(result?.recommendations?.skincare, priceFilter);
  const meta     = result ? (SKIN_META[result.skinType] || SKIN_META.normal) : null;

  return (
    <div className="sc-page">

      {/* ── NAV ── */}
      <nav className="sc-nav">
        <button className="sc-nav-back" onClick={onBack}>← Home</button>
        <span className="sc-nav-logo">🧴 SkinSync — Skincare</span>
        <button className="sc-nav-switch" onClick={goToBeauty}>💄 Beauty →</button>
      </nav>

      <div className="sc-layout">

        {/* ── LEFT PANEL ── */}
        <aside className="sc-left">
          <div className="sc-upload-card">
            <h2 className="sc-upload-title">Analyse Your Skin</h2>
            <p className="sc-upload-sub">Upload a photo or use your live camera</p>

            {/* Input mode toggle */}
            <div className="sc-mode-toggle">
              <button
                className={`sc-mode-btn ${inputMode === "upload" ? "active" : ""}`}
                onClick={() => setInputMode("upload")}
              >📁 Upload</button>
              <button
                className={`sc-mode-btn ${inputMode === "camera" ? "active" : ""}`}
                onClick={() => setInputMode("camera")}
              >📹 Live Camera</button>
            </div>

            {/* Upload mode */}
            {inputMode === "upload" && (
              <>
                <label className="sc-drop-zone" htmlFor="sc-file-input">
                  {preview
                    ? <img src={preview} alt="preview" className="sc-preview-img" />
                    : (
                      <div className="sc-drop-placeholder">
                        <span className="sc-drop-icon">📸</span>
                        <span>Click to select a face photo</span>
                        <span className="sc-drop-hint">JPG, PNG — clear face shot</span>
                      </div>
                    )
                  }
                </label>
                <input
                  id="sc-file-input" type="file" accept="image/*" hidden
                  onChange={e => e.target.files[0] && pickImage(e.target.files[0])}
                />
              </>
            )}

            {/* Camera mode */}
            {inputMode === "camera" && (
              <CameraCapture
                onCapture={(file, dataURL) => pickImage(file)}
                accentColor="#c2185b"
              />
            )}

            <button
              className="sc-analyze-btn"
              onClick={analyze}
              disabled={loading || !preview}
            >
              {loading
                ? <><span className="sc-spinner" /> Analyzing...</>
                : "✨ Analyze My Skin"}
            </button>

            {error && <p className="sc-error">{error}</p>}

            {/* Result summary */}
            {result && meta && (
              <div className="sc-skin-result" style={{ borderColor: meta.color + "55" }}>
                <div className="sc-skin-emoji">{meta.emoji}</div>
                <div className="sc-skin-info">
                  <span className="sc-skin-label" style={{ color: meta.color }}>
                    {meta.label} Skin
                  </span>
                  <div className="sc-conf-bar-wrap">
                    <div
                      className="sc-conf-bar"
                      style={{ width: result.confidence, background: meta.color }}
                    />
                  </div>
                  <span className="sc-conf-text">{result.confidence} confidence</span>
                  <span className="sc-tone">Skin tone: {result.tone}</span>
                </div>
              </div>
            )}
          </div>

          {/* Metrics */}
          {result && (
            <div className="sc-metrics">
              <div className="sc-metric"><span>💡</span><span>Saturation</span><b>{result.metrics.saturation}</b></div>
              <div className="sc-metric"><span>☀️</span><span>Brightness</span><b>{result.metrics.brightness}</b></div>
              <div className="sc-metric"><span>🔬</span><span>Texture</span><b>{result.metrics.texture}</b></div>
              <div className="sc-metric sc-metric--face">
                <span>{result.faceDetected ? "✅" : "⚠️"}</span>
                <span>{result.faceDetected ? "Face detected" : "Using full image"}</span>
              </div>
            </div>
          )}
        </aside>

        {/* ── RIGHT PANEL ── */}
        <main className="sc-right">
          {!result ? (
            <div className="sc-empty">
              <div className="sc-empty-icon">🌸</div>
              <h2>Your personalized skincare awaits</h2>
              <p>Upload a face photo and let AI craft your routine</p>
            </div>
          ) : (
            <>
              {/* Tabs */}
              <div className="sc-tabs">
                <button
                  className={`sc-tab ${activeTab === "products" ? "active" : ""}`}
                  onClick={() => setActiveTab("products")}
                >🛍️ Products</button>
                <button
                  className={`sc-tab ${activeTab === "routine" ? "active" : ""}`}
                  onClick={() => setActiveTab("routine")}
                >📋 Routine</button>
              </div>

              {activeTab === "products" && (
                <>
                  {/* Price filters */}
                  <div className="sc-filters">
                    {PRICE_FILTERS.map(f => (
                      <button
                        key={f.key}
                        className={`sc-filter-chip ${priceFilter === f.key ? "active" : ""}`}
                        onClick={() => setPriceFilter(f.key)}
                      >{f.label}</button>
                    ))}
                  </div>

                  {products.length === 0
                    ? <p className="sc-no-products">No products match this price range.</p>
                    : (
                      <div className="sc-grid">
                        {products.map((p, i) => (
                          <ProductCard key={i} product={p} index={i} />
                        ))}
                      </div>
                    )
                  }
                </>
              )}

              {activeTab === "routine" && (
                <div className="sc-routine">
                  <div className="sc-routine-block">
                    <h3>🌅 Morning Routine</h3>
                    <ol>
                      {result.recommendations.routine.morning.map((step, i) => (
                        <li key={i}><span className="sc-step-num">{i + 1}</span>{step}</li>
                      ))}
                    </ol>
                  </div>
                  <div className="sc-routine-block">
                    <h3>🌙 Night Routine</h3>
                    <ol>
                      {result.recommendations.routine.night.map((step, i) => (
                        <li key={i}><span className="sc-step-num">{i + 1}</span>{step}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
