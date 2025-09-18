import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";
import "./App.css";

// ---------- Login Page ----------
function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      alert("Please enter an email.");
      return;
    }
    navigate("/cart", { state: { email } });
  };

  return (
    <div className="page-center">
      <form className="card" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" className="btn-primary">Login</button>
      </form>
    </div>
  );
}

// ---------- NavBar component ----------
function NavBar({ cartCount, userEmail }) {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">MyShop</Link>
      <div className="nav-right">
        {userEmail && <span className="user">{userEmail}</span>}
        <span className="cart">🛒 {cartCount}</span>
      </div>
    </nav>
  );
}

// ---------- Products component ----------
function Products({ onAddToCart }) {
  const [search, setSearch] = useState("");

  const products = [
    { id: 1, name: "Apple iPhone 14", price: 799 },
    { id: 2, name: "Samsung Galaxy S22", price: 699 },
    { id: 3, name: "Google Pixel 7", price: 599 },
    { id: 4, name: "OnePlus 9 Pro", price: 649 },
    { id: 5, name: "Sony WH-1000XM4 Headphones", price: 349 },
    { id: 6, name: "Dell XPS 13 Laptop", price: 999 },
    { id: 7, name: "Apple AirPods Pro 2", price: 249 },
    { id: 8, name: "Amazon Echo Dot", price: 49 },
    { id: 9, name: "Nintendo Switch", price: 299 },
    { id: 10, name: "Logitech MX Master 3 Mouse", price: 99 },
  ];

  const filtered = search
    ? products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    : products;

  return (
    <div className="products-section">
      <div className="search-bar">
        <input
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={() => setSearch("")} className="btn-secondary">Clear</button>
      </div>

      {filtered.length === 0 ? (
        <p>No products found</p>
      ) : (
        <div className="product-grid">
          {filtered.map((p) => (
            <div key={p.id} className="product-card">
              <h4>{p.name}</h4>
              <p>${p.price}</p>
              <button onClick={() => onAddToCart(p)} className="btn-success">
                Add to cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------- Cart page ----------
function CartPage() {
  const location = useLocation();
  const userEmail = location.state?.email || "";
  const [cartItems, setCartItems] = useState({});

  const addToCart = (product) => {
    setCartItems((prev) => {
      const next = { ...prev };
      next[product.id] = (next[product.id] || 0) + 1;
      return next;
    });
  };

  const cartCount = Object.values(cartItems).reduce((s, q) => s + q, 0);

  return (
    <div>
      <NavBar cartCount={cartCount} userEmail={userEmail} />
      <Products onAddToCart={addToCart} />
    </div>
  );
}

// ---------- App ----------
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </Router>
  );
}