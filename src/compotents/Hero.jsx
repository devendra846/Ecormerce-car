import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/hero.css";

const images = [
  "https://imgd-ct.aeplcdn.com/664x415/ec/79/85/9802/img/ol/Lamborghini-Aventador-Left-Front-Three-Quarter-52647.jpg?v=201711021421&q=80",
  "https://images8.alphacoders.com/136/1367606.jpeg",
  "https://assets.bwbx.io/images/users/iqjWHBFdfxIU/iQ34To9OcH.4/v2/-1x-1.webp"
];

export default function Hero() {
  const navigate = useNavigate();
  const handleClick = () => navigate("/car");
  const handleopen= () => navigate("/login");

  const [current, setCurrent] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <div>
      <nav className="navbar" role="navigation" aria-label="Primary">
        <div className="logo1">
          <img
            src="https://snazzy-douhua-c09af5.netlify.app/logo-white.jpeg"
            alt="logo"
          />
          <span>The Auto Gallery</span>
        </div>

        <button
          className="hamburger"
          aria-label="Toggle navigation"
          aria-controls="primary-menu"
          aria-expanded={isOpen ? "true" : "false"}
          onClick={() => setIsOpen((v) => !v)}
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>

        <ul id="primary-menu" className={`nav-links ${isOpen ? "open" : ""}`}>
          <li><a href="/" onClick={closeMenu}>Home</a></li>
          <li><a href="/buy" onClick={closeMenu}>Buy A Car ▼</a></li>
          <li><a href="/sell" onClick={closeMenu}>Sell Your Car</a></li>
          <li><a href="/maintenance" onClick={closeMenu}>Maintenance</a></li>
          <li><a href="/finance" onClick={closeMenu}>Financing</a></li>
          <li><a href="/contact" onClick={closeMenu}>Contact Us</a></li>
          <li><a href="/about" onClick={closeMenu}>About</a></li>
          <li className="nav-cta"><button className="signin-btn" onClick={closeMenu}>Sign In</button></li>
        </ul>
      </nav>

      <section
        className="hero1"
        style={{ backgroundImage: `url(${images[current]})` }}
      >
        <div className="overlay"></div>

        <div className="hero2">
          <h1>
            Find your Dream <br /> Prestige Car
          </h1>

          <div className="searchbox">
            <input
              type="text"
              placeholder="Search by make, model, or keyword..."
            />
            <button className="search-btn"></button>
          </div>

          <div className="car-options">
            <div className="option" onClick={handleClick}>Buy Cars</div>
            <div className="option">Used Cars</div>
            <div className="option">Electric Cars</div>
          </div>
        </div>

        <button
          className="prev"
          onClick={() =>
            setCurrent((current - 1 + images.length) % images.length)
          }
        >
          ❮
        </button>
        <button
          className="next"
          onClick={() => setCurrent((current + 1) % images.length)}
        >
          ❯
        </button>
      </section>
    </div>
  );
}
