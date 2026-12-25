const API_URL = "https://fakestoreapi.com/products";

async function fetchJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

export function getProducts() {
  return fetchJson(`${API_URL}/category/electronics`);
}

export function getProductById(id) {
  return fetchJson(`${API_URL}/${id}`);
}
