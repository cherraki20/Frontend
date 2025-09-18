// src/hooks/useAuth.js
import { createContext, useContext, useState } from "react";
import api from "../lib/api";

export const AuthContext = createContext(null);

function loadUser() {
  try {
    const raw = localStorage.getItem("user") || localStorage.getItem("ff_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function useAuthProvider() {
  const [user, setUser] = useState(loadUser());
  const [lastError, setLastError] = useState(null);

  const saveUser = (u) => {
    localStorage.setItem("user", JSON.stringify(u));
    localStorage.setItem("ff_user", JSON.stringify(u)); // للتوافق مع كود قديم
    setUser(u);
  };

  const normalizeUser = (u) => {
    // Backend returns: { id, role, firstName, lastName, email, ... }
    // Keep "type" for old UI pieces that expect it
    const type = u.type || u.role;
    return { ...u, type };
  };

  const login = async (email, password) => {
    setLastError(null);
    try {
      const { data } = await api.post("/auth/login", { email, password });
      const normalized = normalizeUser(data.user);
      localStorage.setItem("token", data.token);
      saveUser(normalized);
      return true;
    } catch (e) {
      // Better diagnostics
      if (!e.response) {
        setLastError("Le serveur est indisponible. Réessayez plus tard.");
      } else if (e.response.status === 401) {
        setLastError("Email ou mot de passe incorrect.");
      } else if (e.response.status >= 500) {
        setLastError("Erreur serveur. Réessayez plus tard.");
      } else {
        setLastError(e.response.data?.message || "Une erreur est survenue.");
      }
      console.error("LOGIN_ERR", e?.response?.status, e?.response?.data);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("ff_user");
    setUser(null);
    window.location.href = "/login";
  };

  const register = async (userData) => {
    setLastError(null);

    // Map old shape -> new backend fields
    // Old might send: { type, name, profile, email, password }
    // New expects:    { role, firstName, lastName, email, password }
    const role = userData.role || userData.type || "student";
    let firstName = userData.firstName;
    let lastName  = userData.lastName;

    if ((!firstName || !lastName) && userData.name) {
      // Split "name" into first/last (simple heuristic)
      const parts = String(userData.name).trim().split(/\s+/);
      firstName = firstName || parts[0];
      lastName  = lastName || parts.slice(1).join(" ");
    }

    const payload = {
      role,
      firstName: firstName || "",
      lastName: lastName || "",
      email: userData.email,
      password: userData.password,
    };

    try {
      const { data } = await api.post("/auth/register", payload);
      if (data.user && data.token) {
        const normalized = normalizeUser(data.user);
        localStorage.setItem("token", data.token);
        saveUser(normalized);
        return true;
      }
      return false;
    } catch (e) {
      if (!e.response) {
        setLastError("Le serveur est indisponible. Réessayez plus tard.");
      } else if (e.response.status === 409) {
        setLastError("Cet email est déjà utilisé.");
      } else if (e.response.status >= 500) {
        setLastError("Erreur serveur. Réessayez plus tard.");
      } else {
        setLastError(e.response.data?.message || "Échec de l'inscription.");
      }
      console.error("REGISTER_ERR", e?.response?.status, e?.response?.data);
      return false;
    }
  };

  return { user, login, logout, register, lastError, clearError: () => setLastError(null) };
}

export function useAuth() {
  return useContext(AuthContext);
}
