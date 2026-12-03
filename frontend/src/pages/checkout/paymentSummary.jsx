import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router";
import { formatMoney } from "../../utils/money";

export function PaymentSummary({ paymentSummary, loadCart }) {
  const navigate = useNavigate();
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [error, setError] = useState("");

  async function createOrder() {
    try {
      setIsPlacingOrder(true);
      setError("");

      await axios.post("/api/orders");
      await loadCart?.();

      navigate("/orders");
    } catch (requestError) {
      console.error("Could not place order:", requestError);
      setError("Could not place your order. Please try again.");
    } finally {
      setIsPlacingOrder(false);
    }
  }

  if (!paymentSummary) {
    return null;
  }

  return (
    <aside className="payment-summary">
      <div className="payment-summary-title">Payment Summary</div>

      <div className="payment-summary-row">
        <div>Items ({paymentSummary.totalItems}):</div>
        <div className="payment-summary-money">
          {formatMoney(paymentSummary.productCostCents)}
        </div>
      </div>

      <div className="payment-summary-row">
        <div>Shipping &amp; handling:</div>
        <div className="payment-summary-money">
          {formatMoney(paymentSummary.shippingCostCents)}
        </div>
      </div>

      <div className="payment-summary-row subtotal-row">
        <div>Total before tax:</div>
        <div className="payment-summary-money">
          {formatMoney(paymentSummary.totalCostBeforeTaxCents)}
        </div>
      </div>

      <div className="payment-summary-row">
        <div>Estimated tax:</div>
        <div className="payment-summary-money">
          {formatMoney(paymentSummary.taxCents)}
        </div>
      </div>

      <div className="payment-summary-row total-row">
        <div>Order total:</div>
        <div className="payment-summary-money">
          {formatMoney(paymentSummary.totalCostCents)}
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}

      <button
        className="place-order-button button-primary"
        type="button"
        disabled={paymentSummary.totalItems === 0 || isPlacingOrder}
        onClick={createOrder}
      >
        {isPlacingOrder ? "Placing order..." : "Place your order"}
      </button>
    </aside>
  );
}