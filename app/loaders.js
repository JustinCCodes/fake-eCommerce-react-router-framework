import {
  fetchAllProducts,
  fetchAllCategories,
  fetchProductById,
} from "./data/data.js";

export async function homeLoader() {
  try {
    const [products, categories] = await Promise.all([
      fetchAllProducts(),
      fetchAllCategories(),
    ]);
    return { products, categories };
  } catch (error) {
    throw error;
  }
}

export async function productLoader({ params }) {
  const product = await fetchProductById(params.pid);
  return { product };
}
