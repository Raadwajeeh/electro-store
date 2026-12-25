import ProductCard from "../components/ProductCard";
import { useProducts } from "../hooks/useProducts";

function ProductsPage({ onAddToCart }) {
  const { products, loading, error } = useProducts();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold">Loading products...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <p role="alert" className="text-xl font-semibold text-center">
          Products could not be loaded. Please try again later.
        </p>
      </div>
    );
  }

  return (
    <section className="bg-zinc-100 min-h-screen py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-12">
          All Products
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductsPage;
