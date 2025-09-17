import { useState } from "react";
import "./App.css";

// ✅ ProductCard Component (Redesigned)
function ProductCard({ name, price, inStock, onAddToCart }) {
  const [available, setAvailable] = useState(inStock);

  return (
    <div className="card">
      <h3 className="card-title">{name}</h3>
      <p className="card-price">₹{price.toFixed(2)}</p>
      <p className={`card-stock ${available ? "stock-yes" : "stock-no"}`}>
        {available ? "Available" : "Unavailable"}
      </p>

      <div className="card-actions">
        <button
          className="btn toggle"
          onClick={() => setAvailable(!available)}
        >
          {available ? "Mark Out of Stock" : "Mark In Stock"}
        </button>

        <button
          className="btn cart"
          onClick={onAddToCart}
          disabled={!available}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

// ✅ Main App
function App() {
  const [cartCount, setCartCount] = useState(0);

  const products = [
    { name: "Wireless Mouse", price: 25.99, inStock: true },
    { name: "Mechanical Keyboard", price: 89.49, inStock: false },
    { name: "HD Monitor", price: 199.99, inStock: true },
  ];

  return (
    <div className="app">
      <header>
        <h1 className="store-title">Product Store</h1>
        <p className="cart-info">🛒 {cartCount} items</p>
      </header>

      <div className="grid">
        {products.map((p, i) => (
          <ProductCard
            key={i}
            {...p}
            onAddToCart={() => setCartCount(cartCount + 1)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
