import React from "react";
import {
  FaTiktok,
  FaYoutube,
  FaTwitter,
  FaInstagram,
  FaFacebook,
  FaWeibo,
  FaCoffee,
} from "react-icons/fa";
import "../styles/Footer.css";

// Tambahkan properti className untuk setiap link
const socialLinks = [
  { href: "https://www.tiktok.com/@official_kep1er/", icon: <FaTiktok />, name: "TikTok", className: "tiktok" },
  { href: "https://www.youtube.com/channel/UC8whlOg70m2Yr3qSMjUhh0g", icon: <FaYoutube />, name: "YouTube", className: "youtube" },
  { href: "https://x.com/official_kep1er", icon: <FaTwitter />, name: "X (Twitter)", className: "twitter" },
  {
    href: "https://www.instagram.com/official.kep1er/",
    icon: <FaInstagram />,
    name: "Instagram",
    className: "instagram",
  },
  { href: "https://web.facebook.com/official.kep1er?_rdc=1&_rdr#", icon: <FaFacebook />, name: "Facebook", className: "facebook" },
  { href: "https://cafe.daum.net/kep1er.offcl", icon: <FaCoffee />, name: "Daum Cafe", className: "daum-cafe" },
  { href: "https://m.weibo.cn/u/7724133094", icon: <FaWeibo />, name: "Weibo", className: "weibo" },
];

function Footer() {
  return (
    <footer className="footer-container">
      <img className="footer-logo" alt="Kep1er Logo" src="vite.png" />
      <div className="social-icons">
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            // Gabungkan class dasar dengan class unik
            className={`social-icon-link ${social.className}`}
            aria-label={social.name}
          >
            {social.icon}
          </a>
        ))}
      </div>
    </footer>
  );
}

export default Footer;
