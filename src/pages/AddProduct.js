
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


const AddProduct = () => {
  const [form, setForm] = useState({ name: "", price: "", description: "", image: "" });
  const navigate = useNavigate();

  // Convertir image uploadée en Base64
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm({ ...form, image: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let products = JSON.parse(localStorage.getItem("products")) || [];
    const newProduct = { ...form, id: Date.now() };
    products.push(newProduct);
    localStorage.setItem("products", JSON.stringify(products));
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="Nom du produit"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />
      <input
        type="number"
        placeholder="Prix"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
        required
      />
      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      ></textarea>

      {/* ✅ Input fichier au lieu de l’URL */}
      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        required
      />

      {/* Prévisualisation de l’image */}
      {form.image && (
        <img
          src={form.image}
          alt="Preview"
          style={{ width: "150px", marginTop: "10px", borderRadius: "6px" }}
        />
      )}

      <button type="submit">Ajouter</button>
    </form>
  );
};

export default AddProduct;
