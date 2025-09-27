// src/pages/frontpages/Cart.jsx
import React, { useState } from "react";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity } = useCart();
  const [selectedIds, setSelectedIds] = useState([]);
  const navigate = useNavigate();

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleCheckoutSelected = () => {
    const selectedItems = cart.filter((item) => selectedIds.includes(item.id));
    navigate("/checkout", { state: { selectedItems } });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Keranjang</h1>
      {cart.length === 0 ? (
        <p>Keranjang kosong</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border p-3 rounded"
            >
              <div className="flex items-center space-x-4">
                {/* Checkbox untuk pilih item */}
                <input
                  type="checkbox"
                  checked={selectedIds.includes(item.id)}
                  onChange={() => toggleSelect(item.id)}
                  className="w-5 h-5"
                />
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-contain"
                />
                <div>
                  <h2 className="font-semibold">{item.name}</h2>
                  <p>{item.price}</p>
                  <p className="text-sm font-medium mt-2">Jumlah Item:</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                    >
                      −
                    </button>
                    <span className="font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="px-3 py-1 bg-black text-white rounded hover:bg-gray-800"
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}

          {/* Tombol checkout barang terpilih */}
          <button
            onClick={handleCheckoutSelected}
            disabled={selectedIds.length === 0}
            className="mt-4 px-4 py-2 bg-black text-white rounded hover:bg-gray-800 disabled:opacity-50"
          >
            Checkout Barang Terpilih
          </button>
        </div>
      )}
    </div>
  );
}
