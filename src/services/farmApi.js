import { apiClient } from "./apiClient";

export async function checkBackendHealth() {
  const response = await apiClient.get("/public/health");
  return response.data;
}
