import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router";

import { OrderSummary } from "./OrderSummary";
import { PaymentSummary } from "./paymentSummary";
import "./checkout-header.css";
import "./CheckOut.css";

export function CheckoutPage({ cart = [], loadCart }) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [paymentSummary, setPaymentSummary] = useState(null);

  useEffect(() => {
    axios
      .get("/api/delivery-options")
      .then((response) => {
        const data = response.data;
        const options = Array.isArray(data)
          ? data
          : data?.deliveryOptions ?? [];

        setDeliveryOptions(options);
      })
      .catch((error) => {
        console.error("Could not load delivery options:", error);
      });

    axios
      .get("/api/payment-summary")
      .then((response) => {
        setPaymentSummary(response.data);
      })
      .catch((error) => {
        console.error("Could not load payment summary:", error);
      });
  }, []);

  const itemCount = cart.reduce(
    (total, cartItem) => total + Number(cartItem.quantity ?? 1),
    0
  );

  const displayedItemCount = paymentSummary?.totalItems ?? itemCount;

  function selectDeliveryOption(itemKey, optionId) {
    setSelectedOptions((currentOptions) => ({
      ...currentOptions,
      [itemKey]: String(optionId),
    }));
  }

  async function handleCartUpdated() {
    await loadCart?.();

    try {
      const response = await axios.get("/api/payment-summary");
      setPaymentSummary(response.data);
    } catch (error) {
      console.error("Could not refresh payment summary:", error);
    }
  }

  return (
    <>
      <title>Checkout</title>

      <header className="checkout-header">
        <div className="header-content">
          <div className="checkout-header-left-section">
            <Link to="/">
              <img className="logo" src="/images/logo.png" alt="Store logo" />
              <img
                className="mobile-logo"
                src="/images/mobile-logo.png"
                alt="Store logo"
              />
            </Link>
          </div>

          <div className="checkout-header-middle-section">
            Checkout (
            <Link className="return-to-home-link" to="/">
              {displayedItemCount}{" "}
              {displayedItemCount === 1 ? "item" : "items"}
            </Link>
            )
          </div>

          <div className="checkout-header-right-section">
            <img
              src="/images/icons/checkout-lock-icon.png"
              alt="Secure checkout"
            />
          </div>
        </div>
      </header>

      <main className="checkout-page">
        <h1 className="page-title">Review your order</h1>

        <div className="checkout-grid">
          <OrderSummary
            cart={cart}
            deliveryOptions={deliveryOptions}
            selectedOptions={selectedOptions}
            selectDeliveryOption={selectDeliveryOption}
            onCartUpdated={handleCartUpdated}
          />

          {paymentSummary && (
            <PaymentSummary
              paymentSummary={paymentSummary}
              loadCart={loadCart}
            />
          )}
        </div>
      </main>
    </>
  );
}