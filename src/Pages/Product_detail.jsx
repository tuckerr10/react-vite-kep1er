import React from 'react';
import { useParams } from 'react-router-dom'; // 👈 Hook untuk mengambil ID dari URL
import '../styles/ProductDetail.css'; // 👈 Anda perlu membuat file CSS ini

// Impor data produk yang sama dari Shop.jsx atau dari file terpisah
// (Untuk sederhana, kita copy-paste saja datanya di sini)
const products = [
    // ... (salin-tempel array 'products' yang sama dari Shop.jsx ke sini)
    {
        id: 1,
        name: "BUBBLE GUM",
        version: "RUSH Ver.",
        price: 18.63,
        imageUrl: "/static/media/bg.jpeg", // Ganti path jika perlu
        description: "Ini adalah deskripsi lengkap untuk BUBBLE GUM RUSH Ver.",
        specifications: [
          "VIVID RUBBER KEYRING (W80*H48 mm) / 1ea",
          "SLIDE BOX (W100*H130*D21mm) / 1ea",
          "RANDOM BUBBLE GUM SCENTED HANGING CAR AIR FRESHENER (W70*H70mm) / Random 1 out of 6",
          "MINI PHOTOBOOK (W100*H125 W/H100 mm) / 12p",
          "TATTOO STICKER (W60*H80 mm) / 3ea",
          "PHOTOCARDS (W55*H85mm) / Random 1 out of 8"
        ]
    },
    // ... produk lainnya
];


function ProductDetail() {
  const { productId } = useParams(); // Mengambil ID produk dari URL, misal: "1"
  const product = products.find(p => p.id === parseInt(productId));

  if (!product) {
    return <div>Produk tidak ditemukan!</div>;
  }

  // Logika untuk link WhatsApp
  const yourPhoneNumber = '62895332021293'; // 👈 GANTI DENGAN NOMOR ANDA
  const message = `Halo, saya ingin memesan ${product.name} (${product.version}).`;
  const whatsappLink = `https://wa.me/${yourPhoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="product-detail-page">
      <div className="detail-card">
        <img src={product.imageUrl} alt={product.name} className="detail-image" />
        <div className="detail-info">
          <h1>{product.name} ({product.version})</h1>
          
          <div className="description-section">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          <div className="specifications-section">
            <h3>Specifications</h3>
            <ul>
              {product.specifications.map((spec, index) => (
                <li key={index}>{spec}</li>
              ))}
            </ul>
          </div>
          
          <p className="detail-price">${product.price.toFixed(2)} USD</p>

          <a href={whatsappLink} className="order-now-button" target="_blank" rel="noopener noreferrer">
            ORDER NOW
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;