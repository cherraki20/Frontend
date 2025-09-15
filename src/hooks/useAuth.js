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

  const saveUser = (u) => {
    localStorage.setItem("user", JSON.stringify(u));
    localStorage.setItem("ff_user", JSON.stringify(u)); // توافق مع كود قديم
    setUser(u);
  };

  const login = async (email, password) => {
    try {
      const { data } = await api.post("/auth/login", { email, password });
      // نوحّد الحقل: type (من role)
      const normalized = { ...data.user, type: data.user.type || data.user.role };
      localStorage.setItem("token", data.token);
      saveUser(normalized);
      return true;
    } catch (e) {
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

  return { user, login, logout };
}

export function useAuth() {
  return useContext(AuthContext);
}
