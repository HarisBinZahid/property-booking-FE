import { createContext, useContext, useEffect, useState } from "react";
import { me as apiMe } from "../api/authApi";
const Ctx = createContext();
export const useAuth = () => useContext(Ctx);
export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = localStorage.getItem("token");
    if (!t) {
      setLoading(false);
      return;
    }
    apiMe()
      .then((r) => setUser(r.data))
      .finally(() => setLoading(false));
  }, []);
  const login = (token, user) => {
    localStorage.setItem("token", token);
    setUser(user);
  };
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };
  return (
    <Ctx.Provider value={{ user, loading, login, logout }}>
      {children}
    </Ctx.Provider>
  );
}
