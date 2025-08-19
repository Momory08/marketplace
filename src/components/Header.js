// src/components/Header.js
import React from "react";
import { Link } from "react-router-dom";

const Header = ({ cartCount }) => {
  return (
    <header className="header">
      <Link to="/" className="logo">🛍️ Marketplace</Link>
      <nav>
        <Link to="/">Accueil</Link>
        <Link to="/add">➕ Ajouter un produit</Link>
        <Link to="/cart">🛒 Panier ({cartCount})</Link>
      </nav>
    </header>
  );

  
};

export default Header;
