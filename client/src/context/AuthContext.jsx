import { createContext, useContext, useMemo, useState } from "react";
import api from "../api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("pdfUser")); } catch { return null; }
  });
  const [token, setToken] = useState(() => localStorage.getItem("pdfToken"));

  async function authenticate(endpoint, values) {
    const { data } = await api.post(`/auth/${endpoint}`, values);
    localStorage.setItem("pdfToken", data.token);
    localStorage.setItem("pdfUser", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
  }

  function logout() {
    localStorage.removeItem("pdfToken");
    localStorage.removeItem("pdfUser");
    setToken(null);
    setUser(null);
  }

  const value = useMemo(() => ({ user, token, signup: (v) => authenticate("signup", v), signin: (v) => authenticate("signin", v), logout }), [user, token]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
