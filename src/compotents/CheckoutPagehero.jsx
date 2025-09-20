import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/CheckoutPagehero.css";

const images = [
    "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80",
        "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bugatti/Chiron/8451/1633582433934/side-view-(left)-90.jpg",
        "https://stimg.cardekho.com/images/carexteriorimages/930x620/Bugatti/Chiron/8451/1633582433934/side-view-(left)-90.jpg"
];

export default function CheckoutPagehero() {

  const [current, setCurrent] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
     const navigate = useNavigate();
       const handleClick = () => navigate("/payment");

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <div>
      <nav className="navbarcheck" role="navigation" aria-label="Primary">
        <div className="logocheck">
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

        <ul id="primary-menu" className={`nav-linkscheck ${isOpen ? "open" : ""}`}>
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
        className="herocheck"
        style={{ backgroundImage: `url(${images[current]})` }}
      >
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
      
        <div className="buycheck">
         <div className="name">
            <h1>Bugatti chiron</h1>
            <p>SKU:3740</p>
         </div>
         <div className="price">
           <h2>$489,900</h2>
           <p>From $887/week*</p>
           <p>*Terms and conditions apply</p>
        </div>   
        </div>
        <div className="kmcheck">
            <div className="km">
                <h4>Odometer</h4>
                <h3>100Km</h3>
            </div>
               <div className="km">
                <h4>Body</h4>
                <h3>Sedan</h3>
            </div>
               <div className="km">
                <h4>Transmission</h4>
                <h3>9 SP Automstic G-tronic</h3>
            </div>
               <div className="km">
                <h4>Fuel Typer</h4>
                <h3>Petrol-Preminum ULP</h3>
            </div>
        </div>
        <div className="check">
            <button className="btn12"  onClick={handleClick}>Buy Now</button>
            <button className="btn13">Call Now</button>
            <button className="btn14">Vehicle Enqueiry</button>
        </div>
        <div className="des">
            <button className="descheck">Click Here for a FREE Car history report on this vehicle</button>
        </div>

         <div className="left-section">
        <h2>Product details</h2>
        <table className="details-table">
          <tbody>
            <tr>
              <td className="tdcolor">Odometer</td>
              <td>100 km</td>
              <td className="tdcolor">Colour</td>
              <td>Red</td>
            </tr>
            <tr>
              <td className="tdcolor">Transmission</td>
              <td>Automatic</td>
              <td className="tdcolor">Fuel Type</td>
              <td >Petrol – Premium ULP</td>
            </tr>
            <tr>
              <td className="tdcolor">Body</td>
              <td>Sedan</td>
              <td className="tdcolor">Cylinders</td>
              <td>14</td>
            </tr>
            <tr>
              <td className="tdcolor">Engine Size</td>
              <td>2.0L</td>
              <td className="tdcolor">Engine Capacity</td>
              <td>1991</td>
            </tr>
            <tr>
              <td className="tdcolor">Engine Type</td>
              <td>TURBO DIRECT FINJ</td>
              <td className="tdcolor">Seats</td>
              <td>5</td>
            </tr>
            <tr>
              <td className="tdcolor">Doors</td>
              <td>4</td>
              <td className="tdcolor">Build Date</td>
              <td>March 2023</td>
            </tr>
          </tbody>
        </table>
      </div>
             <div className="right-section">
        <div className="tabs">
          <button className="active">Features</button>
        </div>

        <div className="features-list">
          <ul>
            <li>12 Volt Power Outlet</li>
            <li>Active Brake Assist</li>
            <li>Airbag – Knee Driver</li>
            <li>Active Bonnet</li>
            <li>Apple Car Play</li>
            <li>Adaptive Brakes</li>
            <li>4ETS Electronic Traction System</li>
            <li>Dual Front Airbag Package</li>
            <li>Anti-lock Braking</li>
            <li>Auto Climate Control with Dual Temp Zones</li>
            <li>Active Steering</li>
            <li>Adaptive Cruise Control</li>
            <li>Attention Assist</li>
            <li>Automatic Brake Hold</li>
            <li>Active Blind Spot Assist</li>
            <li>Active High Beam Control</li>
            <li>Active Distance Assist</li>
          </ul>
        </div>
      </div>
      <div className='formscheck'>
        <div className='form1check'>
          <div className="sectioncheck">
            <img src="https://snazzy-douhua-c09af5.netlify.app/logo.jpg" alt="" /> <br />
            <a href="">21 Victoria Avenue, Castle Hill, NSW 2154</a><br />
            <a href="">02 9659 1888</a><br />
            <a href="">sales@theautogallery.com.au</a><br />
            <a href="">Dealer Licence: MD40136</a><br />
          </div>
          <div className="sectioncheck">
            <h1>Quick Links</h1>
            <a href="">Home</a><br />
            <a href="">Buy A Car</a><br />
            <a href="">Sell Your Car</a><br />
            <a href="">Service & Maintenance</a><br />
            <a href="">Financing</a><br />
            <a href="">Brands</a><br />
          </div>
          <div className="sectioncheck">
            <h1>Stay Connected</h1>
            <input type="text" placeholder='Search your Dream car'/>
          </div>
  
        </div>
        <div className='section1check'>
          <a href="">© 2025 The Auto Gallery. All rights reserved.</a>
        </div>
    </div>
    </div>
    
  );
}
