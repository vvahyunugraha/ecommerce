// src/components/Navbar.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const location = useLocation();
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <nav className="bg-gray-100 shadow">
      {/* container flex baris */}
      <div className="max-w-7xl mx-auto px-4">
        {/* flex: kiri untuk logo, kanan untuk menu */}
        <div className="flex items-center justify-between h-16">
          {/* Logo kiri */}
          <div className="text-xl font-bold">MD Project</div>

          {/* Menu pindah ke kanan */}
          <div className="flex items-center space-x-6">
            <Link
              to="/"
              className={`hover:underline ${
                location.pathname === "/" ? "font-bold underline" : ""
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/cart"
              className={`hover:underline ${
                location.pathname === "/cart" ? "font-bold underline" : ""
              }`}
            >
              Cart ({totalQty})
            </Link>
            <Link
              to="/checkout"
              className={`hover:underline ${
                location.pathname === "/checkout" ? "font-bold underline" : ""
              }`}
            >
              Checkout
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
