
import { useState, useEffect } from "react";
import ProductsCard from "../components/productsCard";
import { useCart } from "../components/cartcontext";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useCart();

  async function fetchProducts() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "https://dummyjson.com/products?limit=12"
      );

      if (!response.ok) {
        throw new Error("Failed to load products");
      }

      const data = await response.json();
      setProducts(data.products);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) {
    return <h1>Products loading...</h1>;
  }

  if (error) {
    return (
      <div>
        <p>{error}</p>
        <button onClick={fetchProducts}>Retry</button>
      </div>
    );
  }

  return (
    <section className="cartproducts">
      <h1>Our Products</h1>

      {products.map((product) => {
        const cartProduct = {
          id: product.id,
          name: product.title,
          price: product.price,
          image: product.thumbnail,
        };

        return (
          <ProductsCard
            key={product.id}
            name={product.title}
            price={product.price}
            image={product.thumbnail}
            addToCart={() => addToCart(cartProduct)}
          />
        );
      })}
    </section>
  );
}

export default Products;
