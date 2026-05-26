/* routes/auth.js */
import express  from "express";
import jwt      from "jsonwebtoken";
import User     from "../models/User.js";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "skinsync_secret";

const signToken = (user) =>
  jwt.sign({ id: user._id, username: user.username }, JWT_SECRET, { expiresIn: "7d" });

/* ── POST /api/auth/signup ── */
router.post("/signup", async (req, res) => {
  try {
    const { name, username, email, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ error: "Username and password are required." });

    const existing = await User.findOne({ username: username.toLowerCase() });
    if (existing)
      return res.status(409).json({ error: "Username already taken." });

    const user  = await User.create({ name, username, email, password });
    const token = signToken(user);

    res.status(201).json({
      token,
      user: { id: user._id, username: user.username, name: user.name },
    });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ error: "Server error during signup." });
  }
});

/* ── POST /api/auth/login ── */
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ error: "Username and password are required." });

    const user = await User.findOne({ username: username.toLowerCase() });
    if (!user)
      return res.status(401).json({ error: "Invalid username or password." });

    const ok = await user.comparePassword(password);
    if (!ok)
      return res.status(401).json({ error: "Invalid username or password." });

    const token = signToken(user);
    res.json({
      token,
      user: { id: user._id, username: user.username, name: user.name },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Server error during login." });
  }
});

export default router;
