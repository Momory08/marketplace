// src/pages/Cart.js
import React, { useEffect, useState } from "react";

const Cart = ({ cart, setCart }) => {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const sum = cart.reduce((acc, item) => acc + parseFloat(item.price || 0), 0);
    setTotal(sum);
  }, [cart]);

  const removeFromCart = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const checkout = () => {
    if (cart.length === 0) {
      alert("Votre panier est vide.");
      return;
    }
    alert("Commande validée avec succès 🎉 !");
    setCart([]);
    localStorage.setItem("cart", JSON.stringify([]));
  };

  return (
    <div className="cart-page">
      <h2>🛒 Mon Panier</h2>
      {cart.length === 0 ? (
        <p>Votre panier est vide.</p>
      ) : (
        <>
          <ul>
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <img
                  src={item.image || "https://via.placeholder.com/80"}
                  alt={item.name}
                  width="80"
                />
                <div>
                  <h4>{item.name}</h4>
                  <p>{item.price} €</p>
                </div>
                <button onClick={() => removeFromCart(item.id)}>❌ Supprimer</button>
              </li>
            ))}
          </ul>
          <h3>Total : {total.toFixed(2)} €</h3>
          <button className="checkout-btn" onClick={checkout}>
            ✅ Valider la commande
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
