import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api",
});

/**
 * 🔐 Automatically attach JWT token to every request
 */
API.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }

  return config;
});

/**
 * ✅ LOGIN API
 */
export const loginUser = async (data) => {
  const response = await API.post("/auth/login", data);

  // 🔐 Save complete user object (BEST PRACTICE)
  localStorage.setItem("user", JSON.stringify(response.data));

  return response;
};

export default API;
