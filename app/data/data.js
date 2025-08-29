const API_BASE_URL = "https://fakestoreapi.com";

async function fetchFromAPI(endpoint) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`);

  if (!response.ok) {
    throw new Response("Failed to fetch data from API.", {
      status: response.status,
      statusText: response.statusText,
    });
  }

  return response.json();
}

export function fetchAllProducts() {
  return fetchFromAPI("/products");
}

export function fetchProductById(id) {
  return fetchFromAPI(`/products/${id}`);
}

export function fetchAllCategories() {
  return fetchFromAPI("/products/categories");
}
