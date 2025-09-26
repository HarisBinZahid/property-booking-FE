import axios from "axios";
const http = axios.create({
  baseURL: "http://localhost:8000/api",
  withCredentials: false,
});
http.interceptors.request.use((cfg) => {
  const t = localStorage.getItem("token");
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});
export default http;
