// src/components/SearchBar.js
import React from "react";

const SearchBar = ({ search, setSearch }) => {
  return (
    <input className="search-bar"
      type="text"
      placeholder="Rechercher un produit..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
};

export default SearchBar;
