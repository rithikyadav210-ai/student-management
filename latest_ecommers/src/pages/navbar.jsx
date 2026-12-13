import { Link } from "react-router-dom";
import { useCart } from "../components/cartcontext";

function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="navbar">
      <h2>ShopEasy</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart ({totalItems})</Link>
      </div>
    </nav>
  );
}

export default Navbar;