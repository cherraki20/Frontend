// src/lib/api.js
import axios from "axios";

// Prefer env in dev, fallback to same-origin "/api" in prod
function normBase(u) {
  if (!u) return "/api";
  return u.endsWith("/") ? u.slice(0, -1) : u;
}

const api = axios.create({
  baseURL: normBase(import.meta.env?.VITE_API_URL),
  timeout: 10000, // don't hang forever if backend is down
});

// Attach token automatically
api.interceptors.request.use((cfg) => {
  const t = localStorage.getItem("token");
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

// Global response handling
api.interceptors.response.use(
  (r) => r,
  (e) => {
    // Network/timeout/server unreachable: no response object
    if (!e.response) {
      e.isOffline = true; // let callers detect "server unavailable"
      return Promise.reject(e);
    }

    const { status, config } = e.response;
    const path = new URL(config?.url, window.location.origin).pathname;

    // Don't auto-redirect when the 401 comes from the auth endpoints themselves
    const isAuthPath = path.startsWith("/api/auth/login") || path.startsWith("/api/auth/register");

    if (status === 401 && !isAuthPath) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("ff_user");
      window.location.href = "/login";
    }

    return Promise.reject(e);
  }
);

// (Optional) one-time sanity log — remove after verifying in prod
// console.log("API baseURL =", api.defaults.baseURL);

export default api;
