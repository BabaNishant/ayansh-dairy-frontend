import { apiClient } from "./apiClient";

export async function createOrder(orderData) {
  const response = await apiClient.post("/orders", orderData);
  return response.data;
}

export async function fetchAllOrders() {
  const response = await apiClient.get("/orders");
  return response.data;
}

export async function fetchOrderById(id) {
  const response = await apiClient.get(`/orders/${id}`);
  return response.data;
}

// Backwards-compatible aliases
export const creatOrder = createOrder;
export const fetchallOrders = fetchAllOrders;
