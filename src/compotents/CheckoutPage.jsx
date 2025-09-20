import { useParams } from "react-router-dom";
import "../styles/CheckoutPage.css"

export default function CheckoutPage() {
  return (
      <div className="payment-section">
        <h2>Choose Payment Method</h2>
        <form>
          <label><input type="radio" name="payment" /> UPI</label><br/>
          <label><input type="radio" name="payment" /> Debit / Credit Card</label><br/>
          <label><input type="radio" name="payment" /> Net Banking</label><br/>
          <label><input type="radio" name="payment" /> Cash on Delivery</label><br/>
          <label><input type="radio" name="payment" /> EMI</label><br/>
          <button type="submit" className="pay-btn">Proceed to Pay</button>
        </form>
      </div>
  );
}
