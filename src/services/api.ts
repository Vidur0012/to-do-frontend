import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:9001"
});

// ✅ Add token to every API request (if exists in localStorage)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
