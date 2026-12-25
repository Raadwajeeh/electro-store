import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";

// Loads the product list and keeps track of the loading and error state.
export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      try {
        const productsFromApi = await getProducts();
        if (active) setProducts(productsFromApi);
      } catch (err) {
        console.error("Failed to fetch products:", err);
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProducts();

    return () => {
      active = false;
    };
  }, []);

  return { products, loading, error };
}
