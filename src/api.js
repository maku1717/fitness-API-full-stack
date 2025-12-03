import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_FITNESS_TRACKER_API,
});

api.interceptors.request.use((config) => {
  console.log("Request sent:", config.url);
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
