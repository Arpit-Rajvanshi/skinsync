/* CameraCapture.jsx — Live webcam feed + capture (fixed black-screen) */
import { useRef, useState, useEffect, useCallback } from "react";
import "./CameraCapture.css";

export default function CameraCapture({ onCapture, accentColor = "#c2185b" }) {
  const videoRef  = useRef(null);
  const canvasRef = useRef(null);

  const [stream,    setStream]    = useState(null);
  const [active,    setActive]    = useState(false);
  const [countdown, setCountdown] = useState(null);
  const [captured,  setCaptured]  = useState(null);
  const [error,     setError]     = useState("");
  const [facing,    setFacing]    = useState("user");

  /* ── KEY FIX: assign srcObject via useEffect whenever stream changes ── */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (stream) {
      video.srcObject = stream;
    } else {
      video.srcObject = null;
    }
  }, [stream]);

  /* Stop all tracks */
  const stopStream = useCallback((s) => {
    if (s) s.getTracks().forEach(t => t.stop());
  }, []);

  /* Cleanup on unmount */
  useEffect(() => {
    return () => stopStream(stream);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Start camera */
  const startCamera = useCallback(async (facingMode = "user") => {
    setError("");
    setCaptured(null);

    // Stop any previous stream first
    setStream(prev => { stopStream(prev); return null; });

    try {
      const s = await navigator.mediaDevices.getUserMedia({
        video: { facingMode, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      setStream(s);
      setActive(true);
    } catch (e) {
      setError(
        e.name === "NotAllowedError"
          ? "Camera permission denied. Please allow camera access in your browser and try again."
          : "Could not access camera: " + e.message
      );
    }
  }, [stopStream]);

  /* Stop camera */
  const stopCamera = useCallback(() => {
    setStream(prev => { stopStream(prev); return null; });
    setActive(false);
    setCountdown(null);
  }, [stopStream]);

  /* Flip camera */
  const flipCamera = useCallback(() => {
    const next = facing === "user" ? "environment" : "user";
    setFacing(next);
    startCamera(next);
  }, [facing, startCamera]);

  /* Countdown then capture */
  const startCountdown = useCallback(() => {
    let count = 3;
    setCountdown(count);
    const iv = setInterval(() => {
      count -= 1;
      if (count > 0) {
        setCountdown(count);
      } else {
        clearInterval(iv);
        setCountdown(null);
        doCapture();
      }
    }, 1000);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Capture a frame */
  const doCapture = useCallback(() => {
    const video  = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width  = video.videoWidth  || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext("2d");

    if (facing === "user") {
      // Mirror horizontally so the selfie looks natural
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0);

    const dataURL = canvas.toDataURL("image/jpeg", 0.92);
    setCaptured(dataURL);
    stopCamera();

    canvas.toBlob(blob => {
      if (!blob) return;
      const file = new File([blob], "webcam-capture.jpg", { type: "image/jpeg" });
      onCapture(file, dataURL);
    }, "image/jpeg", 0.92);
  }, [facing, stopCamera, onCapture]);

  /* Retake */
  const retake = () => {
    setCaptured(null);
    startCamera(facing);
  };

  return (
    <div className="cc-root">

      {/* ── IDLE STATE ── */}
      {!active && !captured && (
        <div className="cc-start" onClick={() => startCamera(facing)}>
          <div className="cc-start-icon">📹</div>
          <span className="cc-start-label">Use Live Camera</span>
          <span className="cc-start-hint">Click to enable webcam</span>
        </div>
      )}

      {/* ── LIVE FEED ── */}
      {active && (
        <div className="cc-live-wrap">
          <div className="cc-live-badge">
            <span className="cc-live-dot" />
            LIVE
          </div>

          {/*
            CRITICAL: autoPlay + muted + playsInline are required React props.
            srcObject is set via useEffect above — NOT as a JSX prop.
          */}
          <video
            ref={videoRef}
            className="cc-video"
            autoPlay
            muted
            playsInline
            style={{ transform: facing === "user" ? "scaleX(-1)" : "none" }}
          />

          {/* Face guide */}
          <div className="cc-face-guide">
            <div className="cc-guide-ring" style={{ borderColor: accentColor + "99" }} />
          </div>

          {/* Countdown overlay */}
          {countdown !== null && (
            <div className="cc-countdown">
              <span style={{ color: accentColor }}>{countdown}</span>
            </div>
          )}

          {/* Controls */}
          <div className="cc-controls">
            <button className="cc-ctrl-btn" onClick={stopCamera} title="Stop">✕</button>
            <button
              className="cc-capture-btn"
              style={{ background: `linear-gradient(135deg, ${accentColor}, #7c0d3a)` }}
              onClick={startCountdown}
              disabled={countdown !== null}
            >
              {countdown !== null ? `${countdown}…` : "📸 Capture"}
            </button>
            <button className="cc-ctrl-btn" onClick={flipCamera} title="Flip">🔄</button>
          </div>
        </div>
      )}

      {/* ── CAPTURED PREVIEW ── */}
      {captured && (
        <div className="cc-preview-wrap">
          <img src={captured} alt="Captured" className="cc-captured-img" />
          <div className="cc-preview-overlay">
            <span className="cc-preview-badge">✅ Ready to analyse</span>
            <button className="cc-retake-btn" onClick={retake}>🔄 Retake</button>
          </div>
        </div>
      )}

      {error && <p className="cc-error">{error}</p>}

      <canvas ref={canvasRef} style={{ display: "none" }} />
    </div>
  );
}
