/* api.js — centralized API helpers */
const BASE = "http://localhost:5000";

/* ── Auth ── */
export async function apiSignup({ name, username, password }) {
  const res  = await fetch(`${BASE}/api/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, username, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Signup failed");
  return data;  // { token, user }
}

export async function apiLogin({ username, password }) {
  const res  = await fetch(`${BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Login failed");
  return data;  // { token, user }
}

/* ── Analysis history ── */
export async function apiSaveAnalysis(resultPayload) {
  const token = localStorage.getItem("ss_token");
  if (!token) return;   // not logged in with real account — skip silently
  const res = await fetch(`${BASE}/api/history`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(resultPayload),
  });
  return res.json();
}

export async function apiGetHistory() {
  const token = localStorage.getItem("ss_token");
  if (!token) return [];
  const res = await fetch(`${BASE}/api/history`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function apiDeleteHistory(id) {
  const token = localStorage.getItem("ss_token");
  if (!token) return;
  await fetch(`${BASE}/api/history/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}
