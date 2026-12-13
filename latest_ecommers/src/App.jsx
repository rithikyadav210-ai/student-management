
import { useState } from "react";
import Cart from "./pages/cart";
import Product from "./pages/product";
import products from "./components/products";
import { Link, Routes, Route } from "react-router-dom";
import { useCart } from "./components/cartcontext";
import Navbar from "./pages/navbar";
import "./App.css";

function App() {
  const {
    cart,
    addToCart,
    decreaseQuantity: removeFromCart,
    totalItems: itemCount,
    totalPrice,
  } = useCart();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  // Search and category filtering
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || product.category === category)
  );

  // Sort products by price
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sort === "low") {
      return a.price - b.price;
    }

    if (sort === "high") {
      return b.price - a.price;
    }

    return 0;
  });

  const productPage = (
    <>
      <div className="catalog-controls">
        <input
          type="search"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          aria-label="Filter by category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Accessories">Accessories</option>
        </select>
        <select
          aria-label="Sort products"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Default Sorting</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>
      <Product
        products={sortedProducts}
        addToCart={addToCart}
      />
    </>
  );

  return (
    <main className="app">
      <Navbar />
      <h1>Shopping Store</h1>
      <section className="sections">
        <nav>
          <Link to="/">Home</Link>
          <Link to="/product">Products</Link>
          <Link to="/cart">Cart ({itemCount})</Link>
        </nav>
        <Routes>
          <Route path="/" element={productPage} />
          <Route path="/product" element={productPage} />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                itemCount={itemCount}
                totalPrice={totalPrice}
                removeFromCart={removeFromCart}
              />
            }
          />
          
        </Routes>
      </section>
    </main>
  );
}

export default App;
