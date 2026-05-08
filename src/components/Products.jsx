// src/components/Products.jsx
import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { Link } from "react-router-dom";
import { useCart } from "../CartContext";

function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton skeleton-image" />
      <div className="skeleton-body">
        <div className="skeleton skeleton-line" />
        <div className="skeleton skeleton-line short" />
        <div className="skeleton skeleton-line price" />
      </div>
    </div>
  );
}

export default function Products({ filters, onFilterToggle }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { cartItems } = useCart();

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const categoryMap = {
    all: "",
    men: "men's clothing",
    women: "women's clothing",
    accessories: "jewelery",
  };

  const filteredProducts = products
    .filter((p) =>
      p.title.toLowerCase().includes((filters.search || "").toLowerCase()),
    )
    .filter((p) => {
      if (filters.category === "all") return true;
      return p.category === categoryMap[filters.category];
    })
    .filter((p) => p.price <= (filters.price ?? 1000))
    .sort((a, b) => {
      if (filters.sort === "price") return a.price - b.price;
      if (filters.sort === "newest") return b.id - a.id;
      return 0;
    });

  return (
    <section className="products">
      {/* Mobile filter button */}
      <button className="filter-toggle-btn" onClick={onFilterToggle}>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="8" y1="12" x2="20" y2="12" />
          <line x1="12" y1="18" x2="20" y2="18" />
        </svg>
        Filters
      </button>

      <h1>
        Products{" "}
        {!loading && (
          <span
            style={{
              fontSize: "14px",
              fontWeight: 400,
              color: "var(--clr-ink-3)",
              fontFamily: "var(--font-body)",
            }}
          >
            ({filteredProducts.length} items)
          </span>
        )}
      </h1>

      <div className="product-grid">
        {loading ? (
          Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
        ) : filteredProducts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3>No products found</h3>
            <p>Try adjusting your filters or search term.</p>
          </div>
        ) : (
          filteredProducts.map((product) => {
            const inCart = cartItems.some((item) => item.id === product.id);
            return (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                style={{ textDecoration: "none" }}
              >
                <ProductCard product={product} inCart={inCart} />
              </Link>
            );
          })
        )}
      </div>
    </section>
  );
}
