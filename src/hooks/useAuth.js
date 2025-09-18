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

  const register = async (userData) => {
    try {
      // Ensure email and password are present
      const payload = {
        email: userData.email,
        password: userData.password,
        type: userData.type,
        name: userData.name,
        profile: userData.profile
      };
      const { data } = await api.post("/auth/register", payload);
      // Save user and token if registration returns them
      if (data.user && data.token) {
        const normalized = { ...data.user, type: data.user.type || data.user.role };
        localStorage.setItem("token", data.token);
        saveUser(normalized);
        return true;
      }
      return false;
    } catch (e) {
      console.error("REGISTER_ERR", e?.response?.status, e?.response?.data);
      return false;
    }
  };

  return { user, login, logout, register };
}

export function useAuth() {
  return useContext(AuthContext);
}
