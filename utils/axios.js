import axios from "axios";
import { getCookie, removeCookie, setCookie } from "./cookie";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

const refreshAccessToken = async () => {
  const refreshToken = getCookie("refreshToken");

  if (!refreshToken) return null;

  const { data } = await axios.post(
    `${process.env.NEXT_PUBLIC_BASE_URL}/auth/refresh-token`,
    { refreshToken }
  );

  if (data.accessToken) {
    setCookie("accessToken", data.accessToken, 30);
  }

  if (data.refreshToken) {
    setCookie("refreshToken", data.refreshToken, 360);
  }

  return data.accessToken;
};

api.interceptors.request.use(async (config) => {
  let accessToken = getCookie("accessToken");

  if (!accessToken && getCookie("refreshToken")) {
    accessToken = await refreshAccessToken();
  }

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      !error.response ||
      originalRequest._retry ||
      (error.response.status !== 401 && error.response.status !== 403)
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      const accessToken = await refreshAccessToken();

      if (!accessToken) {
        handleLogout();
        return Promise.reject(error);
      }

      originalRequest.headers.Authorization = `Bearer ${accessToken}`;

      return api(originalRequest);
    } catch (err) {
      handleLogout();
      return Promise.reject(err);
    }
  }
);

const handleLogout = () => {
  removeCookie("accessToken");
  removeCookie("refreshToken");
  removeCookie("user");

  if (typeof window !== "undefined") {
    window.location.href = "/";
  }
};

export default api;