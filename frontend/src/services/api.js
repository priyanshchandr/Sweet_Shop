import axios from "axios";

const api = axios.create({
  baseURL: "https://sweet-shop-website.onrender.com/api", // backend endpoint
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  // console.log(token);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
