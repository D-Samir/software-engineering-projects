import { createContext, useContext, useState } from "react";
import { api } from "../api/api";

const AuthContext = createContext(null);

function readSaved() {
  try { return JSON.parse(localStorage.getItem("foundit_user")); } catch { return null; }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSaved);

  const save = ({ token, user }) => {
    try {
      localStorage.setItem("foundit_token", token);
      localStorage.setItem("foundit_user", JSON.stringify(user));
    } catch { /* storage not available */ }
    setUser(user);
    return user;
  };

  const login = async (email, password) => save(await api.login(email, password));
  const register = async (name, email, password) => save(await api.register(name, email, password));
  const logout = () => {
    try { localStorage.removeItem("foundit_token"); localStorage.removeItem("foundit_user"); } catch { /* ignore */ }
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
