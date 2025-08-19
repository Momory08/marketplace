// src/pages/ProductDetail.js
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const ProductDetail = ({ cart, setCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const savedProducts = JSON.parse(localStorage.getItem("products")) || [];
    const found = savedProducts.find((p) => p.id === parseInt(id));
    setProduct(found);
  }, [id]);

  const addToCart = () => {
    setCart([...cart, product]);
  };

  if (!product) return <p>Produit introuvable.</p>;

  return (
    <div className="product-detail">
      <img src={product.image || "https://via.placeholder.com/150"} alt={product.name} />
      <h2>{product.name}</h2>
      <p>Prix : {product.price} €</p>
      <p>{product.description}</p>
      <button onClick={addToCart}>Ajouter au panier</button>
    </div>
  );
};

export default ProductDetail;
