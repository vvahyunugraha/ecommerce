import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();

  // Data produk dengan deskripsi berbeda-beda
  const products = [
    { id: 1, name: "Monitor", price: "Rp 5.000.000", desc: "Monitor full HD 27 inch dengan warna tajam", image: "/monitor.png" },
    { id: 2, name: "Mouse", price: "Rp 250.000", desc: "Mouse wireless ergonomis untuk kerja dan gaming", image: "/mouse.png" },
    { id: 3, name: "Keyboard", price: "Rp 450.000", desc: "Keyboard mechanical switch blue, nyaman untuk mengetik", image: "/keyboard.png" },
    { id: 4, name: "Tablet", price: "Rp 3.500.000", desc: "Tablet layar besar untuk hiburan dan produktivitas", image: "/tablet.png" },
    { id: 5, name: "iPhone 17", price: "Rp 25.000.000", desc: "iPhone generasi terbaru dengan kamera super canggih", image: "/iphone17.png" },
    { id: 6, name: "Kursi Gaming", price: "Rp 2.500.000", desc: "Kursi gaming ergonomis dan nyaman untuk sesi panjang", image: "/kursi-gaming.png" },
    { id: 7, name: "Nvidia GPU 5090", price: "Rp 40.000.000", desc: "GPU terbaru Nvidia dengan performa luar biasa", image: "/nvidia5090.png" },
  ];

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="p-6">
        <h2>Produk tidak ditemukan</h2>
        <Link to="/" className="text-blue-600 hover:underline">
          Kembali ke Dashboard
        </Link>
      </div>
    );
  }

  // State untuk komentar dan rating
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState([]); // simpan list review user

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0 || comment.trim() === "") return;
    const newReview = { rating, comment, date: new Date().toLocaleString() };
    setReviews([newReview, ...reviews]);
    setRating(0);
    setComment("");
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <Link to="/" className="text-blue-600 hover:underline text-sm">
        ← Kembali
      </Link>

      <div className="bg-white rounded-md shadow p-6 mt-4 max-w-3xl mx-auto">
        <div className="flex flex-col md:flex-row gap-6">
          <img
            src={product.image}
            alt={product.name}
            className="w-full md:w-1/3 h-60 object-contain border rounded"
          />
          <div className="flex-1">
            <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
            <p className="text-gray-600 mb-2">{product.desc}</p>
            <p className="text-lg font-semibold mb-4">{product.price}</p>
          </div>
        </div>

        {/* Form input rating & komentar */}
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-2">Tulis Ulasan Anda</h2>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, index) => (
                <svg
                  key={index}
                  onClick={() => setRating(index + 1)}
                  className={`w-6 h-6 cursor-pointer ${
                    index < rating ? "text-yellow-400" : "text-gray-300"
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.163c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.955c.3.922-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.196-1.539-1.118l1.287-3.955a1 1 0 00-.364-1.118L2.063 9.382c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.955z" />
                </svg>
              ))}
              <span className="ml-2 text-sm text-gray-500">{rating}/5</span>
            </div>
            <textarea
              className="w-full border border-gray-300 rounded p-2 text-sm"
              rows="3"
              placeholder="Tulis komentar anda di sini..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            {/* tombol hitam */}
            <button
              type="submit"
              className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800 text-sm"
            >
              Kirim Ulasan
            </button>
          </form>
        </div>

        {/* List ulasan */}
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-2">Ulasan Pembeli</h2>
          {reviews.length === 0 ? (
            <p className="text-sm text-gray-500">Belum ada ulasan.</p>
          ) : (
            <ul className="space-y-3">
              {reviews.map((r, idx) => (
                <li
                  key={idx}
                  className="border border-gray-200 rounded-md p-3 bg-gray-50"
                >
                  <div className="flex items-center mb-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 ${
                          i < r.rating ? "text-yellow-400" : "text-gray-300"
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.163c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.955c.3.922-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.196-1.539-1.118l1.287-3.955a1 1 0 00-.364-1.118L2.063 9.382c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.955z" />
                      </svg>
                    ))}
                    <span className="ml-2 text-xs text-gray-500">
                      {r.rating}/5 - {r.date}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700">{r.comment}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
