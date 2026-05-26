/* useAnalyze.js — shared upload + analysis logic with MongoDB history save */
import { useState } from "react";
import { apiSaveAnalysis } from "./api";

export function useAnalyze(sharedResult, setSharedResult) {
  const [image,   setImage]   = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  const pickImage = (file) => {
    setImage(file);
    setPreview(URL.createObjectURL(file));
    setSharedResult(null);
    setError("");
  };

  const analyze = async () => {
    if (!image) { setError("Please select a face photo or capture one with the camera."); return; }
    setLoading(true);
    setError("");

    const fd = new FormData();
    fd.append("image", image);

    try {
      const res  = await fetch("http://localhost:5000/analyze", { method: "POST", body: fd });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setSharedResult(data);
        // ── Auto-save to MongoDB (silently, doesn't block UI) ──
        apiSaveAnalysis({
          skinType:     data.skinType,
          tone:         data.tone,
          confidence:   data.confidence,
          faceDetected: data.faceDetected,
          metrics:      data.metrics,
          recommendations: data.recommendations,
          imageRef:     image.name,
        }).catch(() => {}); // ignore if user not logged in with real account
      }
    } catch {
      setError("Cannot reach the server. Make sure the backend is running on port 5000.");
    }
    setLoading(false);
  };

  return { image, preview, loading, error, pickImage, analyze, result: sharedResult };
}

/* Price filter helper */
export const PRICE_FILTERS = [
  { key: "all",   label: "All Prices" },
  { key: "u500",  label: "Under ₹500" },
  { key: "5to10", label: "₹500 – ₹1000" },
  { key: "1to2k", label: "₹1000 – ₹2000" },
  { key: "prem",  label: "Premium ₹2000+" },
];

export function applyPriceFilter(products, key) {
  if (!products) return [];
  switch (key) {
    case "u500":  return products.filter(p => p.price < 500);
    case "5to10": return products.filter(p => p.price >= 500  && p.price <= 1000);
    case "1to2k": return products.filter(p => p.price > 1000  && p.price <= 2000);
    case "prem":  return products.filter(p => p.price > 2000);
    default:      return products;
  }
}
