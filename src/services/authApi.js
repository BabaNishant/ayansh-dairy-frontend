import { apiClient } from "./apiClient";

export async function loginUser({ email, password }) {
  const response = await apiClient.post("/users/login", { email, password });
  return response.data;
}

export async function registerUser({ fullName, email, password }) {
  const response = await apiClient.post("/users/register", {
    fullName,
    email,
    password,
  });
  return response.data;
}
