import { apiClient } from "./apiClient";

/**
 * Fetches dairy products from GET /api/public/products and normalizes fields
 * to match the frontend product card shape.
 */
export async function fetchProducts({ category, inStock } = {}) {
  const params = {};
  if (category) {
    params.category = category;
  }
  if (typeof inStock === "boolean") {
    params.inStock = inStock;
  }

  const response = await apiClient.get("/public/products", { params });
  if (!Array.isArray(response.data)) {
    return [];
  }

  return response.data.map((product) => ({
    ...product,
    unit: product.unit || product.unitLabel || "",
    brand: product.brand || product.category || "Ayansh",
    perishable: typeof product.perishable === "boolean" ? product.perishable : true,
  }));
}
