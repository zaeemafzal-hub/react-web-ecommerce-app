// src/pages/ProductDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../CartContext";
import ProductCard from "../components/ProductCard";

function SkeletonDetail() {
  return (
    <div className="product-detail-container">
      <div
        className="skeleton skeleton-line"
        style={{ width: 200, height: 14, marginBottom: 32 }}
      />
      <div className="product-detail">
        <div
          className="skeleton"
          style={{
            borderRadius: "var(--radius-xl)",
            aspectRatio: "1",
            flex: 1,
          }}
        />
        <div
          className="product-info"
          style={{ gap: 16, display: "flex", flexDirection: "column" }}
        >
          <div
            className="skeleton skeleton-line"
            style={{ height: 14, width: 80 }}
          />
          <div
            className="skeleton skeleton-line"
            style={{ height: 28, width: "90%" }}
          />
          <div
            className="skeleton skeleton-line"
            style={{ height: 28, width: "70%" }}
          />
          <div
            className="skeleton skeleton-line"
            style={{ height: 36, width: 100 }}
          />
          <div className="skeleton skeleton-line" style={{ height: 80 }} />
          <div
            className="skeleton skeleton-line"
            style={{ height: 48, marginTop: 8 }}
          />
        </div>
      </div>
    </div>
  );
}

function StarRating({ rate, count }) {
  const full = Math.round(rate);
  return (
    <div className="product-rating">
      <span className="stars">
        {"★".repeat(full)}
        {"☆".repeat(5 - full)}
      </span>
      <span className="rating-text">
        {rate} ({count} reviews)
      </span>
    </div>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart, cartItems } = useCart();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setLoading(true);
    setProduct(null);
    setRelatedProducts([]);
    setQuantity(1);

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
        return fetch(
          `https://fakestoreapi.com/products/category/${encodeURIComponent(data.category)}`,
        );
      })
      .then((res) => res.json())
      .then((data) => {
        setRelatedProducts(data.filter((p) => p.id !== parseInt(id)));
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    if (!inCart) addToCart({ ...product, quantity });
  };

  if (loading) return <SkeletonDetail />;
  if (!product)
    return (
      <div
        className="product-detail-container"
        style={{ textAlign: "center", paddingTop: 60 }}
      >
        <div style={{ fontSize: 48, marginBottom: 16 }}>😕</div>
        <h2 style={{ fontFamily: "var(--font-display)", marginBottom: 8 }}>
          Product not found
        </h2>
        <Link to="/" style={{ color: "var(--clr-ink-3)", fontSize: 14 }}>
          ← Back to shop
        </Link>
      </div>
    );

  const inCart = cartItems.some((item) => item.id === product.id);

  // Capitalize category label
  const categoryLabel = product.category
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <div className="product-detail-container">
      {/* Breadcrumb */}
      <nav className="breadcrumb">
        <Link to="/">Home</Link>
        <span className="breadcrumb-sep">›</span>
        <Link to="/" style={{ color: "var(--clr-ink-3)" }}>
          {categoryLabel}
        </Link>
        <span className="breadcrumb-sep">›</span>
        <span>
          {product.title.slice(0, 40)}
          {product.title.length > 40 ? "…" : ""}
        </span>
      </nav>

      {/* Main product section */}
      <div className="product-detail">
        {/* Image */}
        <div className="product-image-wrap">
          <img
            src={product.image}
            alt={product.title}
            className="product-image"
          />
        </div>

        {/* Info */}
        <div className="product-info">
          <span className="product-category-tag">{categoryLabel}</span>

          <h1>{product.title}</h1>

          {product.rating && (
            <StarRating
              rate={product.rating.rate}
              count={product.rating.count}
            />
          )}

          <div className="product-price">${product.price.toFixed(2)}</div>

          <div className="product-divider" />

          <p className="description">{product.description}</p>

          {/* Quantity */}
          <div>
            <p className="quantity-label">Quantity</p>
            <div className="quantity-selector">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
                −
              </button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((q) => q + 1)}>+</button>
            </div>
          </div>

          {/* Add to Cart */}
          <button
            className={`btn add-cart-btn${inCart ? " in-cart" : ""}`}
            onClick={handleAddToCart}
            disabled={inCart}
          >
            {inCart ? "✓  Already in Cart" : "Add to Cart"}
          </button>

          {/* Trust badges */}
          <div
            style={{
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
              marginTop: 4,
            }}
          >
            {[
              { icon: "🚚", text: "Free shipping over $100" },
              { icon: "↩️", text: "30-day returns" },
            ].map(({ icon, text }) => (
              <span
                key={text}
                style={{
                  fontSize: "12px",
                  color: "var(--clr-ink-3)",
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                {icon} {text}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="related-products">
          <h2>Related Products</h2>
          <div className="product-grid">
            {relatedProducts.map((p) => {
              const pInCart = cartItems.some((item) => item.id === p.id);
              return (
                <Link
                  key={p.id}
                  to={`/product/${p.id}`}
                  className="related-link"
                >
                  <ProductCard product={p} inCart={pInCart} />
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
