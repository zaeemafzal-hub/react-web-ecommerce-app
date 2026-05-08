// src/components/SidePanel.jsx
import React from "react";

export default function SidePanel({ filters, setFilters, isOpen, onClose }) {
  const handleCategoryChange = (e) => {
    setFilters((prev) => ({ ...prev, category: e.target.value }));
  };

  const handlePriceChange = (e) => {
    setFilters((prev) => ({ ...prev, price: Number(e.target.value) }));
  };

  const handleSortChange = (e) => {
    setFilters((prev) => ({ ...prev, sort: e.target.value }));
  };

  const handleReset = () => {
    setFilters({
      category: "all",
      price: 1000,
      sort: "",
      search: filters.search,
    });
  };

  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(26,24,20,0.4)",
            zIndex: 199,
            backdropFilter: "blur(2px)",
          }}
        />
      )}

      <aside className={`side-bar${isOpen ? " open" : ""}`}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <h2>Filters</h2>
          <button
            onClick={handleReset}
            style={{
              background: "none",
              border: "none",
              fontSize: "12px",
              fontWeight: 600,
              color: "var(--clr-ink-3)",
              cursor: "pointer",
              padding: "4px 8px",
              borderRadius: "var(--radius-sm)",
              fontFamily: "var(--font-body)",
              transition: "color 200ms",
            }}
            onMouseOver={(e) => (e.target.style.color = "var(--clr-ink)")}
            onMouseOut={(e) => (e.target.style.color = "var(--clr-ink-3)")}
          >
            Reset
          </button>
        </div>

        {/* Category */}
        <div className="filter-group">
          <h3>Category</h3>
          {[
            { value: "all", label: "All" },
            { value: "men", label: "Men" },
            { value: "women", label: "Women" },
            { value: "accessories", label: "Accessories" },
          ].map(({ value, label }) => (
            <label key={value}>
              <input
                type="radio"
                name="category"
                value={value}
                checked={filters.category === value}
                onChange={handleCategoryChange}
              />
              {label}
            </label>
          ))}
        </div>

        {/* Price */}
        <div className="filter-group">
          <h3>Price (max)</h3>
          <div className="price-range-wrapper">
            <div className="price-range-labels">
              <span className="price-range-value">${filters.price}</span>
              <span className="price-range-max">of $1000</span>
            </div>
            <input
              type="range"
              min="0"
              max="1000"
              step="10"
              value={filters.price}
              onChange={handlePriceChange}
            />
          </div>
        </div>

        {/* Sort */}
        <div className="filter-group">
          <h3>Sort</h3>
          {[
            { value: "price", label: "Price (Low → High)" },
            { value: "newest", label: "Newest" },
            { value: "", label: "None" },
          ].map(({ value, label }) => (
            <label key={label}>
              <input
                type="radio"
                name="sort"
                value={value}
                checked={filters.sort === value}
                onChange={handleSortChange}
              />
              {label}
            </label>
          ))}
        </div>

        {/* Mobile close */}
        <button
          onClick={onClose}
          style={{
            marginTop: "auto",
            padding: "14px",
            background: "var(--clr-ink)",
            color: "#fff",
            border: "none",
            borderRadius: "var(--radius-md)",
            fontFamily: "var(--font-body)",
            fontSize: "15px",
            fontWeight: 600,
            cursor: "pointer",
            display: "none",
          }}
          className="sidebar-apply-btn"
        >
          Apply Filters
        </button>
      </aside>
    </>
  );
}
