import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function MainLayout() {
  const location = useLocation();
  const { cart } = useCart();

  const navItem = (to, label) => (
    <Link
      to={to}
      className={`px-3 py-2 ${
        location.pathname === to ? "font-bold underline" : ""
      }`}
    >
      {label}
    </Link>
  );

  return (
    <div className="flex flex-col min-h-screen">
      <nav className="bg-gray-100 p-4 flex justify-between">
        <div className="flex space-x-4">
          {navItem("/", "Dashboard")}
          {navItem("/cart", `Cart (${cart.length})`)}
          {navItem("/checkout", "Checkout")}
        </div>
      </nav>
      <main className="flex-1 p-4">
        <Outlet />
      </main>
    </div>
  );
}
