import React from "react";
import SidePanel from "../components/SidePanel";
import Products from "../components/Products";

export default function Home({ filters, setFilters }) {
  return (
    <div className="home-layout">
      {/* Filters controller */}
      <SidePanel filters={filters} setFilters={setFilters} />

      {/* Products react to filters */}
      <Products filters={filters} />
    </div>
  );
}
