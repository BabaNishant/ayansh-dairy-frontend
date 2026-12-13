import axios from "axios";

const rawBaseUrl =
  import.meta.env.VITE_API_BASE_URL || "https://ayansh-dairy-backend.onrender.com/api";
export const API_BASE_URL = rawBaseUrl.replace(/\/+$/, "");

/**
 * Shared Axios client configured for the Spring Boot backend.
 * Keeps withCredentials false to match SecurityConfig (allowCredentials=false, allowedOriginPatterns="*").
 */
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: false,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Extracts a readable error message from Spring Boot GlobalExceptionHandler or plain-text responses.
 */
export function getApiErrorMessage(error, fallback = "Request failed. Please try again.") {
  const data = error?.response?.data;
  if (typeof data === "string" && data.trim()) {
    return data;
  }
  if (data && typeof data === "object" && typeof data.message === "string" && data.message.trim()) {
    return data.message;
  }
  if (typeof error?.message === "string" && error.message.trim()) {
    return error.message;
  }
  return fallback;
}
