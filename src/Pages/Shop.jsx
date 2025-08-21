import React, { useState } from "react";
import "../styles/Shop.css"; // Kita akan buat file CSS ini selanjutnya
import bg from "../assets/images/Shopp/bg.jpeg";
import XL from "../assets/images/Shopp/XL.jpeg";
import kit from "../assets/images/Shopp/kit.jpeg";
import tiptap1 from "../assets/images/Shopp/tiptap1.jpg";
import tiptap2 from "../assets/images/Shopp/tiptap2.jpeg";
import kp1 from "../assets/images/Shopp/kp1.jpeg";
import kp2 from "../assets/images/Shopp/kp2.jpeg";



// Data produk dibuat dalam bentuk array agar dinamis dan mudah dikelola
const products = [
  {
    id: 1,
    name: "BUBBLE GUM",
    version: "RUSH Ver.",
    price: 18.63,
    imageUrl: bg,
  },
  {
    id: 2,
    name: "BUBBLE GUM",
    version: "KiT Ver.",
    price: 12.28,
    imageUrl: kit,
  },
  {
    id: 3,
    name: "BUBBLE GUM",
    version: "Bubble Ver.",
    price: 12.87,
    imageUrl: XL,
  },
  {
    id: 4,
    name: "BUBBLE GUM",
    version: "Gum Ver.",
    price: 12.87,
    imageUrl: XL,
  },
  // Tambahkan produk lain di sini dengan mudah
  {
    id: 5,
    name: "TIPI-TAP",
    version:"",
    price: 18.63,
    imageUrl: tiptap1,
  },
  {
    id: 6,
    name: "TIPI-TAP",
    version: "PLVE Ver.",
    price: 12.28,
    imageUrl: tiptap2,
  },
  {
    id: 7,
    name: "Kep1going On",
    version: "",
    price: 12.87,
    imageUrl: kp1,
  },
  {
    id: 8,
    name: "Kep1going On",
    version: "Limited Edition VOYAGE ver.",
    price: 12.87,
    imageUrl: kp2,
  },
];

function Shop() {
  const [filter, setFilter] = useState("All");

  return (
    <div className="shop-page">
      <div className="shop-header">
        <h1>Official Merchandise</h1>
        <div className="filter-buttons">
          
          {/* Tambahkan filter lain jika perlu */}
        </div>
      </div>

      <div className="product-grid">
  {products.map((product) => {
    // 1. Definisikan nomor tujuan dan pesan untuk setiap produk
    const phoneNumber = "62895332021293";
    const message = `Hi, I want to buy this ${product.name} (${product.version}).`;

    // 2. Buat link WhatsApp yang lengkap dan aman untuk URL
    const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;

    return (
      <div key={product.id} className="product-card">
        <img
          src={product.imageUrl}
          alt={`${product.name} - ${product.version}`}
          className="product-image"
        />
        <div className="product-info">
          <p className="product-name">
              {product.name}
              {product.version && ` (${product.version})`}
            </p>
          <p className="product-price">${product.price.toFixed(2)} USD</p>
        </div>

        {/* 3. Ganti <button> menjadi <a> dengan href yang sudah dibuat */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="view-details-button"
        >
          ORDER
        </a>
      </div>
    );
  })}
</div>
    </div>
  );
}

export default Shop;
