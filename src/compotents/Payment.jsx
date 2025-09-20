import React from "react";
import "../styles/Payment.css";

const Payment = () => {
  return (
    <div className="checkout-container">
      <div className="checkout-left">
        <img src="https://media.wired.com/photos/5d6ecc7c4697d8000907f2e2/3:2/w_2560%2Cc_limit/Transpo_Bugatti_05_08_ss300p_ehra-lessien.jpg" alt="" />
        <h1>Bugatti chiron</h1>
        <p className="coupon">Have a coupon? <a href="#">Click here to enter your code</a></p>
        <section className="payment-method">
          <h2>Payment Method</h2>
          <div className="payment-option">
            <input type="radio" id="full" name="payment" defaultChecked />
            <label htmlFor="full">
              <b>Pay in Full</b> <br />
              Pay $1,000 deposit now and $188,900 on delivery
            </label>
          </div>
          <div className="payment-option">
            <input type="radio" id="weekly" name="payment" />
            <label htmlFor="weekly">
              <b>Weekly Payments</b> <br />
              Pay $1,000 deposit now and $987 per week* <br />
              <small>*Super smart 7.9% APR. Subject to finance approval.</small>
            </label>
          </div>
        </section>

        <div className="trade-in">
          <input type="checkbox" id="trade" />
          <label htmlFor="trade">
            I have a vehicle to trade in
          </label>
          <p className="trade-note">
            Trade-in means we can use your current vehicle to reduce the price of your new car. 
            For example, if your car is valued at $20,000 and your new car costs $50,000, 
            you’ll only need to pay the $30,000 difference. We’ll handle all the paperwork.
          </p>
        </div>

        <section className="billing">
          <h2>Billing Details</h2>
          <div className="billing-grid">
            <input type="text" placeholder="First name *" />
            <input type="text" placeholder="Last name *" />
            <select>
              <option>Australia</option>
              <option>USA</option>
              <option>India</option>
            </select>
            <input type="text" placeholder="Street address *" />
            <input type="text" placeholder="Apartment, suite, unit, etc. (optional)" />
            <input type="text" placeholder="Town / City *" />
            <select>
              <option>Select a state</option>
              <option>NSW</option>
              <option>VIC</option>
              <option>QLD</option>
            </select>
            <input type="text" placeholder="ZIP Code *" />
            <input type="text" placeholder="Phone (optional)" />
            <input type="email" placeholder="Email address *" />
            <input type="text" placeholder="Driver License Number *" />
            <input type="date" placeholder="Date of Birth *" />
          </div>
        </section>

        <div className="ship-different">
          <input type="checkbox" id="ship" />
          <label htmlFor="ship">Ship to a different address?</label>
        </div>


        <textarea placeholder="Order notes (optional)"></textarea>
      </div>

      <div className="checkout-right">
        <div className="order-summary">
          <h3>Your Order</h3>
          <div className="car-details">
            <img src="https://www.motortrend.com/uploads/sites/5/2021/06/2021-Tesla-Model-S-Plaid-2.jpg" alt="Tesla" />
            <div>
              <p><b>Bugatti chiron</b></p>
              <p>2025</p>
            </div>
          </div>

          <div className="price-details">
            <p>Deposit <span>$1,000</span></p>
            <p>Balance Due on Delivery <span>$480,900</span></p>
            <h4>Total <span>$479,900</span></h4>
          </div>

          <div className="payment-buttons">
            <button className="btn-outline">Pay deposit now & lock your new car</button>
            <button className="btn-outline">Pay the balance upon delivery</button>
            <button className="btn-primary">Buy online with $1,000 deposit now</button>
          </div>

          <p className="privacy-note">
            Your personal data will be used to process your order, support your experience, 
            and for other purposes described in our <a href="#">privacy policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Payment;
