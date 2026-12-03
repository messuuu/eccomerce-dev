import axios from "axios";
import { Fragment, useEffect, useState } from "react";
import { Link } from "react-router";
import { Header } from "../../components/Header";
import { formatMoney } from "../../utils/money";
import "./OrdersPage.css";

function formatDate(timestamp) {
  if (!timestamp) {
    return "Date unavailable";
  }

  return new Date(timestamp).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
  });
}

export function OrdersPage({ cart = [] }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("/api/orders?expand=products")
      .then((response) => {
        const data = response.data;
        const orderList = Array.isArray(data) ? data : data?.orders ?? [];
        setOrders(orderList);
      })
      .catch((requestError) => {
        console.error("Could not load orders:", requestError);
        setError("Could not load orders. Check that the backend is running.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <>
      <title>Orders</title>

      <Header cart={cart} />

      <main className="orders-page">
        <h1 className="page-title">Your Orders</h1>

        {loading && <p>Loading orders...</p>}
        {error && <p className="error-message">{error}</p>}
        {!loading && !error && orders.length === 0 && <p>No orders yet.</p>}

        {!loading && !error && orders.length > 0 && (
          <div className="orders-grid">
            {orders.map((order) => (
              <section className="order-container" key={order.id}>
                <div className="order-header">
                  <div className="order-header-left-section">
                    <div className="order-date">
                      <div className="order-header-label">Order Placed:</div>
                      <div>{formatDate(order.orderTimeMs)}</div>
                    </div>

                    <div className="order-total">
                      <div className="order-header-label">Total:</div>
                      <div>{formatMoney(order.totalCostCents)}</div>
                    </div>
                  </div>

                  <div className="order-header-right-section">
                    <div className="order-header-label">Order ID:</div>
                    <div>{order.id}</div>
                  </div>
                </div>

                <div className="order-details-grid">
                  {(order.products ?? []).map((orderProduct, index) => {
                    const product = orderProduct.product ?? orderProduct;
                    const imageSrc = product.image
                      ? product.image.startsWith("/")
                        ? product.image
                        : `/${product.image}`
                      : "";

                    const productKey =
                      orderProduct.productId ?? product.id ?? index;

                    return (
                      <Fragment key={productKey}>
                        <div className="product-image-container">
                          <img
                            src={imageSrc}
                            alt={product.name ?? "Product"}
                          />
                        </div>

                        <div className="product-details">
                          <div className="product-name">{product.name}</div>
                          <div className="product-delivery-date">
                            Arriving on:{" "}
                            {formatDate(orderProduct.estimatedDeliveryTimeMs)}
                          </div>
                          <div className="product-quantity">
                            Quantity: {orderProduct.quantity}
                          </div>

                          <button
                            className="buy-again-button button-primary"
                            type="button"
                          >
                            <img
                              className="buy-again-icon"
                              src="/images/icons/buy-again.png"
                              alt=""
                            />
                            <span className="buy-again-message">
                              Add to Cart
                            </span>
                          </button>
                        </div>

                        <div className="product-actions">
                          <Link
                            className="track-package-button button-secondary"
                            to="/tracking"
                          >
                            Track package
                          </Link>
                        </div>
                      </Fragment>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>
    </>
  );
}