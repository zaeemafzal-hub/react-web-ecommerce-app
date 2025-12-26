import React from "react";

export default function SidePanel({ filters, setFilters }) {
  const handleCategoryChange = (e) => {
    setFilters((prev) => ({ ...prev, category: e.target.value }));
  };

  const handlePriceChange = (e) => {
    setFilters((prev) => ({ ...prev, price: Number(e.target.value) }));
  };

  const handleSortChange = (e) => {
    setFilters((prev) => ({ ...prev, sort: e.target.value }));
  };

  return (
    <aside className="side-panel">
      <h2>Filters</h2>

      {/* Category */}
      <div className="filter-group">
        <h3>Category</h3>
        <label>
          <input
            type="radio"
            name="category"
            value="all"
            checked={filters.category === "all"}
            onChange={handleCategoryChange}
          />
          All
        </label>
        <label>
          <input
            type="radio"
            name="category"
            value="men"
            checked={filters.category === "men"}
            onChange={handleCategoryChange}
          />
          Men
        </label>
        <label>
          <input
            type="radio"
            name="category"
            value="women"
            checked={filters.category === "women"}
            onChange={handleCategoryChange}
          />
          Women
        </label>
        <label>
          <input
            type="radio"
            name="category"
            value="accessories"
            checked={filters.category === "accessories"}
            onChange={handleCategoryChange}
          />
          Accessories
        </label>
      </div>

      {/* Price */}
      <div className="filter-group">
        <h3>Price (max)</h3>
        <input
          type="range"
          min="0"
          max="1000"
          value={filters.price}
          onChange={handlePriceChange}
        />
        <span>${filters.price}</span>
      </div>

      {/* Sort */}
      <div className="filter-group">
        <h3>Sort</h3>
        <label>
          <input
            type="radio"
            name="sort"
            value="price"
            checked={filters.sort === "price"}
            onChange={handleSortChange}
          />
          Price (Low → High)
        </label>
        <label>
          <input
            type="radio"
            name="sort"
            value="newest"
            checked={filters.sort === "newest"}
            onChange={handleSortChange}
          />
          Newest
        </label>
        <label>
          <input
            type="radio"
            name="sort"
            value=""
            checked={filters.sort === ""}
            onChange={handleSortChange}
          />
          None
        </label>
      </div>
    </aside>
  );
}
