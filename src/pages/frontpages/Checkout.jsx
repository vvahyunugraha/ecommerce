// src/pages/frontpages/Checkout.jsx
import React, { useState } from "react";
import { useLocation } from "react-router-dom";

export default function Checkout() {
  const location = useLocation();
  // barang terpilih dikirim lewat state
  const selectedItems = location.state?.selectedItems || [];

  // form input
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("transfer");

  const totalHarga = selectedItems.reduce((acc, item) => {
    const angka = parseInt(item.price.replace(/[^0-9]/g, ""));
    return acc + angka * (item.quantity || 1);
  }, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Pesanan ${name} alamat ${address} metode ${paymentMethod} total Rp${totalHarga.toLocaleString(
        "id-ID"
      )} diproses`
    );
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      {selectedItems.length === 0 ? (
        <p>Tidak ada barang dipilih untuk checkout.</p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            {selectedItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border p-2 rounded"
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-contain"
                  />
                  <div>
                    <h2 className="font-semibold">{item.name}</h2>
                    <p>{item.price}</p>
                    <p className="text-sm text-gray-500">
                      Jumlah: {item.quantity}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border p-4 rounded space-y-4">
            <div>
              <label className="block font-semibold mb-1">Nama Penerima</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border rounded px-3 py-2"
                placeholder="Masukkan nama penerima"
                required
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Alamat Pengiriman</label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full border rounded px-3 py-2"
                placeholder="Masukkan alamat lengkap"
                required
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Metode Pembayaran</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full border rounded px-3 py-2"
              >
                <option value="transfer">Transfer Bank</option>
                <option value="cod">COD (Bayar di tempat)</option>
                <option value="ewallet">E-Wallet</option>
                <option value="kartu">Kartu Kredit/Debit</option>
              </select>
            </div>
          </div>

          <div className="text-right font-semibold text-lg">
            Total Harga: Rp {totalHarga.toLocaleString("id-ID")}
          </div>

          <button
            type="submit"
            className="w-full mt-2 px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
          >
            Proses Pembayaran
          </button>
        </form>
      )}
    </div>
  );
}
