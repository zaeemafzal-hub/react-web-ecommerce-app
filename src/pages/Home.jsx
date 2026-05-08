// src/pages/Home.jsx
import React, { useState } from "react";
import SidePanel from "../components/SidePanel";
import Products from "../components/Products";

export default function Home() {
  const [filters, setFilters] = useState({
    category: "all",
    price: 1000,
    sort: "",
    search: "",
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="home-layout">
      <SidePanel
        filters={filters}
        setFilters={setFilters}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <Products filters={filters} onFilterToggle={() => setSidebarOpen(true)} />
    </div>
  );
}
