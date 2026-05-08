// src/components/ProductCard.jsx
import React from "react";
import { useCart } from "../CartContext";

export default function ProductCard({ product, inCart }) {
  const { addToCart } = useCart();

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!inCart) addToCart({ ...product, quantity: 1 });
  };

  const handleFav = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // favourite logic here
  };

  return (
    <div className="product-card">
      <div className="product-card-image-wrap">
        <img src={product.image} alt={product.title} loading="lazy" />
      </div>

      <div className="product-card-body">
        <div className="details">
          <h1>{product.title}</h1>
        </div>
        <div className="product-card-meta">
          <h3>${product.price}</h3>
          {product.rating && (
            <span style={{ fontSize: "12px", color: "var(--clr-ink-3)" }}>
              ★ {product.rating.rate}
            </span>
          )}
        </div>
      </div>

      <div className="actions">
        <button
          className={`btn${inCart ? " in-cart" : ""}`}
          onClick={handleAdd}
          disabled={inCart}
        >
          {inCart ? "✓ In Cart" : "Add to Cart"}
        </button>
        <button className="fav-icon" onClick={handleFav} title="Wishlist">
          ♡
        </button>
      </div>
    </div>
  );
}
