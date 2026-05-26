/* BeautyPage.jsx */
import { useState } from "react";
import { useAnalyze, PRICE_FILTERS, applyPriceFilter } from "./useAnalyze";
import ProductCard from "./ProductCard";
import CameraCapture from "./CameraCapture";
import "./BeautyPage.css";

const TONE_FOUNDATION = {
  "fair":      { tip: "Choose foundations with pink or neutral undertones (N10–N30 range).", shade: "#f8d5c0" },
  "medium":    { tip: "Warm beige or golden undertones work best (N40–N60 range).", shade: "#d4956a" },
  "olive/tan": { tip: "Look for olive or golden foundations (W40–W60 range).", shade: "#b07045" },
  "deep":      { tip: "Rich warm or neutral deep shades (W70–W90 range) will match you best.", shade: "#7a4420" },
};

const CATEGORY_FILTERS = [
  { key: "all", label: "All" },
  { key: "foundation",    label: "💄 Foundation" },
  { key: "concealer",     label: "✨ Concealer" },
  { key: "blush",         label: "🌸 Blush" },
  { key: "lipstick",      label: "💋 Lipstick" },
  { key: "eyeliner",      label: "👁️ Eyeliner" },
  { key: "setting_spray", label: "💨 Setting Spray" },
];

export default function BeautyPage({ sharedResult, setSharedResult, onBack, goToSkincare }) {
  const { preview, loading, error, pickImage, analyze, result } =
    useAnalyze(sharedResult, setSharedResult);

  const [priceFilter,    setPriceFilter]    = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [inputMode,      setInputMode]      = useState("upload"); // upload | camera

  /* Apply both filters */
  let products = applyPriceFilter(result?.recommendations?.beauty, priceFilter);
  if (categoryFilter !== "all") products = products.filter(p => p.category === categoryFilter);

  const tone     = result?.tone || "medium";
  const toneMeta = TONE_FOUNDATION[tone] || TONE_FOUNDATION["medium"];

  return (
    <div className="bp-page">

      {/* ── NAV ── */}
      <nav className="bp-nav">
        <button className="bp-nav-back" onClick={onBack}>← Home</button>
        <span className="bp-nav-logo">💄 SkinSync — Beauty</span>
        <button className="bp-nav-switch" onClick={goToSkincare}>🧴 Skincare →</button>
      </nav>

      <div className="bp-layout">

        {/* ── LEFT PANEL ── */}
        <aside className="bp-left">
          <div className="bp-upload-card">
            <h2 className="bp-upload-title">Match Your Makeup</h2>
            <p className="bp-upload-sub">Upload a photo or use your live camera</p>

            {/* Input mode toggle */}
            <div className="bp-mode-toggle">
              <button
                className={`bp-mode-btn ${inputMode === "upload" ? "active" : ""}`}
                onClick={() => setInputMode("upload")}
              >📁 Upload</button>
              <button
                className={`bp-mode-btn ${inputMode === "camera" ? "active" : ""}`}
                onClick={() => setInputMode("camera")}
              >📹 Live Camera</button>
            </div>

            {/* Upload mode */}
            {inputMode === "upload" && (
              <>
                <label className="bp-drop-zone" htmlFor="bp-file-input">
                  {preview
                    ? <img src={preview} alt="preview" className="bp-preview-img" />
                    : (
                      <div className="bp-drop-placeholder">
                        <span className="bp-drop-icon">🥳</span>
                        <span>Click to upload your selfie</span>
                        <span className="bp-drop-hint">Best results with a clear face photo</span>
                      </div>
                    )
                  }
                </label>
                <input
                  id="bp-file-input" type="file" accept="image/*" hidden
                  onChange={e => e.target.files[0] && pickImage(e.target.files[0])}
                />
              </>
            )}

            {/* Camera mode */}
            {inputMode === "camera" && (
              <CameraCapture
                onCapture={(file) => pickImage(file)}
                accentColor="#7b1fa2"
              />
            )}

            <button
              className="bp-analyze-btn"
              onClick={analyze}
              disabled={loading || !preview}
            >
              {loading
                ? <><span className="bp-spinner" /> Analyzing...</>
                : "💄 Get My Beauty Picks"}
            </button>

            {error && <p className="bp-error">{error}</p>}

            {/* Skin tone card */}
            {result && (
              <div className="bp-tone-card">
                <div className="bp-tone-swatch" style={{ background: toneMeta.shade }} />
                <div className="bp-tone-info">
                  <span className="bp-tone-label">Skin Tone</span>
                  <span className="bp-tone-val">{tone}</span>
                  <p className="bp-tone-tip">{toneMeta.tip}</p>
                </div>
              </div>
            )}

            {/* Skin type + confidence */}
            {result && (
              <div className="bp-conf-pill">
                <span>{result.skinType} skin</span>
                <span className="bp-conf-num">{result.confidence}</span>
              </div>
            )}
          </div>

          {/* Beauty Tips */}
          {result?.recommendations?.beautyTips?.length > 0 && (
            <div className="bp-tips-card">
              <h3>💡 Beauty Tips for {result.skinType} skin</h3>
              <ul>
                {result.recommendations.beautyTips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        {/* ── RIGHT PANEL ── */}
        <main className="bp-right">
          {!result ? (
            <div className="bp-empty">
              <div className="bp-empty-icon">💄</div>
              <h2>Your beauty match is one upload away</h2>
              <p>AI will recommend makeup based on your skin tone & type</p>
            </div>
          ) : (
            <>
              {/* Category filter */}
              <div className="bp-cat-filters">
                {CATEGORY_FILTERS.map(f => (
                  <button
                    key={f.key}
                    className={`bp-cat-chip ${categoryFilter === f.key ? "active" : ""}`}
                    onClick={() => setCategoryFilter(f.key)}
                  >{f.label}</button>
                ))}
              </div>

              {/* Price filters */}
              <div className="bp-price-filters">
                {PRICE_FILTERS.map(f => (
                  <button
                    key={f.key}
                    className={`bp-price-chip ${priceFilter === f.key ? "active" : ""}`}
                    onClick={() => setPriceFilter(f.key)}
                  >{f.label}</button>
                ))}
              </div>

              {/* Count */}
              <p className="bp-count">{products.length} product{products.length !== 1 ? "s" : ""} found</p>

              {products.length === 0
                ? <p className="bp-no-products">No products match this filter. Try adjusting the category or price.</p>
                : (
                  <div className="bp-grid">
                    {products.map((p, i) => (
                      <ProductCard key={i} product={p} index={i} />
                    ))}
                  </div>
                )
              }
            </>
          )}
        </main>
      </div>
    </div>
  );
}
