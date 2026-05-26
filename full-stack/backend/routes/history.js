/* routes/history.js */
import express  from "express";
import jwt      from "jsonwebtoken";
import Analysis from "../models/Analysis.js";

const router     = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "skinsync_secret";

/* ── Middleware: verify JWT ── */
function auth(req, res, next) {
  const header = req.headers.authorization || "";
  const token  = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "No token — please log in." });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token." });
  }
}

/* ── POST /api/history — save an analysis result ── */
router.post("/", auth, async (req, res) => {
  try {
    const { skinType, tone, confidence, faceDetected, metrics, recommendations, imageRef } = req.body;
    if (!skinType) return res.status(400).json({ error: "skinType is required." });

    const doc = await Analysis.create({
      userId: req.user.id,
      skinType, tone, confidence, faceDetected, metrics, recommendations, imageRef,
    });
    res.status(201).json({ message: "Analysis saved.", id: doc._id });
  } catch (err) {
    console.error("Save history error:", err);
    res.status(500).json({ error: "Failed to save analysis." });
  }
});

/* ── GET /api/history — get current user's history ── */
router.get("/", auth, async (req, res) => {
  try {
    const history = await Analysis
      .find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(20)
      .select("-recommendations.skincare -recommendations.beauty"); // lighter payload for list
    res.json(history);
  } catch (err) {
    console.error("Fetch history error:", err);
    res.status(500).json({ error: "Failed to fetch history." });
  }
});

/* ── GET /api/history/:id — get one full analysis ── */
router.get("/:id", auth, async (req, res) => {
  try {
    const doc = await Analysis.findOne({ _id: req.params.id, userId: req.user.id });
    if (!doc) return res.status(404).json({ error: "Not found." });
    res.json(doc);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch analysis." });
  }
});

/* ── DELETE /api/history/:id — delete one entry ── */
router.delete("/:id", auth, async (req, res) => {
  try {
    await Analysis.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    res.json({ message: "Deleted." });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete." });
  }
});

export default router;
