import http from "./http";
export const login = (email, password) =>
  http.post("/login", { email, password });
export const me = () => http.get("/me");
export const logout = () => http.post("/logout");
