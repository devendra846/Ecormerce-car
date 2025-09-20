import { useState } from "react";
import "../styles/carhero.css";

const images = [
  "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Bugatti_Mistral_2.jpg/1200px-Bugatti_Mistral_2.jpg"

];

export default function carhero() {

  const [current, setCurrent] = useState(0);
  const [isOpen, setIsOpen] = useState(false);


  const closeMenu = () => setIsOpen(false);

  return (
    <div>
      <nav className="navbarcar" role="navigation" aria-label="Primary">
        <div className="logocar">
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

        <ul id="primary-menu" className={`nav-linkscar ${isOpen ? "open" : ""}`}>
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
        className="hero1car"
        style={{ backgroundImage: `url(${images[current]})` }}
      >
      </section>
    </div>
  );
}
