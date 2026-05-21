import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
  withCredentials: true,
});

// Optional: response interceptor to surface 401 cleanly
api.interceptors.response.use(
  (res) => res,
  (err) => {
    return Promise.reject(err);
  }
);
