// src/pages/frontpages/Dashboard.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export default function Dashboard() {
  const { addToCart } = useCart();
  const [showNotif, setShowNotif] = useState(false);

  const products = [
    { id: 1, name: "Monitor", price: "Rp 5.000.000", desc: "Deskripsi Monitor", image: "/monitor.png" },
    { id: 2, name: "Mouse", price: "Rp 250.000", desc: "Deskripsi Mouse", image: "/mouse.png" },
    { id: 3, name: "Keyboard", price: "Rp 450.000", desc: "Deskripsi Keyboard", image: "/keyboard.png" },
    { id: 4, name: "Tablet", price: "Rp 3.500.000", desc: "Deskripsi Tablet", image: "/tablet.png" },
    { id: 5, name: "iPhone 17", price: "Rp 25.000.000", desc: "Deskripsi iPhone 17", image: "/iphone17.png" },
    { id: 6, name: "Kursi Gaming", price: "Rp 2.500.000", desc: "Deskripsi Kursi Gaming", image: "/kursi-gaming.png" },
    { id: 7, name: "Nvidia GPU 5090", price: "Rp 40.000.000", desc: "Deskripsi Nvidia GPU 5090", image: "/nvidia5090.png" },
  ];

  const handleAddToCart = (product) => {
    addToCart(product);
    setShowNotif(true);
    setTimeout(() => setShowNotif(false), 2000); // hilang 2 detik
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen relative">
      {/* Notifikasi di tengah layar */}
      {showNotif && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-black text-white px-6 py-3 rounded shadow-lg animate-fade-in-out">
            Produk dimasukkan ke keranjang
          </div>
        </div>
      )}

      <h1 className="text-3xl font-bold mb-6 text-center">Dashboard Produk</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white border border-gray-200 rounded-md p-4 flex flex-col items-center hover:shadow-lg hover:-translate-y-1 transition"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-44 object-contain mb-2"
            />
            <h2 className="font-semibold text-lg text-center">{product.name}</h2>
            <p className="text-gray-700 text-sm font-medium">{product.price}</p>
            <Link
              to={`/product/${product.id}`}
              className="text-blue-600 hover:underline mt-1 text-sm"
            >
              Lihat Detail
            </Link>
            <button
              onClick={() => handleAddToCart(product)}
              className="mt-2 px-3 py-2 bg-black text-white rounded text-sm font-semibold hover:bg-gray-800 transition"
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
