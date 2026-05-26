import "dotenv/config";
import express   from "express";
import cors      from "cors";
import multer    from "multer";
import path      from "path";
import { exec }  from "child_process";
import { fileURLToPath } from "url";
import mongoose  from "mongoose";

import authRouter    from "./routes/auth.js";
import historyRouter from "./routes/history.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app       = express();
const PORT      = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/skinsync";

/* ── Middleware ── */
app.use(cors());
app.use(express.json());

/* ── MongoDB connection ── */
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected:", MONGO_URI))
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
    console.warn("⚠️  Running without DB — auth/history endpoints will not work.");
  });

mongoose.connection.on("disconnected", () =>
  console.warn("⚠️  MongoDB disconnected.")
);

/* ── File upload ── */
const upload = multer({ dest: path.join(__dirname, "uploads/") });

/* ── Routes ── */
app.use("/api/auth",    authRouter);
app.use("/api/history", historyRouter);

/* ── AI Analysis ── */
app.post("/analyze", upload.single("image"), (req, res) => {
  if (!req.file)
    return res.status(400).json({ error: "No image uploaded" });

  const imagePath  = req.file.path;
  const scriptPath = path.join(__dirname, "..", "ai", "analyze.py");
  const command    = `python "${scriptPath}" "${imagePath}"`;

  exec(command, { timeout: 30000 }, (err, stdout, stderr) => {
    if (err) {
      console.error("AI error:", stderr);
      return res.status(500).json({ error: "AI analysis failed", detail: stderr });
    }
    try {
      const result = JSON.parse(stdout.trim());
      res.json(result);
    } catch {
      res.status(500).json({ error: "Invalid AI output", raw: stdout });
    }
  });
});

/* ── Health check ── */
app.get("/health", (req, res) =>
  res.json({
    status: "ok",
    db: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  })
);

app.listen(PORT, () =>
  console.log(`✅ Server running on http://localhost:${PORT}`)
);