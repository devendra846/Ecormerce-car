import React from "react";
import "../styles/buyonline.css";

export default function BuyOnline() {
  return (
    <section className="buyonline">
        <div className="content">
          <h1>
            BUY ONLINE. <span className="highlight">HAVE IT DELIVERED.</span>
          </h1>
          <p className="subtitle">
            Experience a seamless and hassle-free way to buy your next prestige car online
          </p>

          <div className="steps">
            <div className="stepes">
              <div className="stepss"><h2>1</h2></div>
              <div className="stepess">
                 <h3>Choose Your Dream Car </h3>
              <p>
                Explore our wide range of new, used, and electric prestige cars
                from top brands.
              </p>
              </div>
            </div>
            <div className="stepes">
              <div className="stepss"><h2>2</h2></div>
              <div className="stepess">
                 <h3>Get Pre-Approved & Buy Online </h3>
              <p>
                Secure competitive financing in minutes or pay outright with our seamless online process.
              </p>
              </div>
            </div>
            <div className="stepes">
              <div className="stepss"><h2>3</h2></div>
              <div className="stepess">
                 <h3>Choose Delivery or Pickup </h3>
              <p>
               Have your car delivered to your doorstep or pick it up at our showroom.
              </p>
              </div>
            </div>
            <button className="buy-btn"> Buy Online</button>
          </div>
        
        </div>
        <div className="phone">
              <img
                src="https://snazzy-douhua-c09af5.netlify.app/phone-mockup.png"
                alt="Porsche Taycan"
              />
            </div>

      </section>
  );
}
