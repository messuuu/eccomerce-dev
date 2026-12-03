import { Link } from "react-router";
import "./header.css";

export function Header({ cart = [] }) {
  const totalQuantity = cart.reduce(
    (total, cartItem) => total + Number(cartItem.quantity ?? 0),
    0
  );

  return (
    <header className="header">
      <div className="left-section">
        <Link to="/" className="header-link">
          <img
            className="logo"
            src="/images/logo-white.png"
            alt="Store logo"
          />
          <img
            className="mobile-logo"
            src="/images/mobile-logo-white.png"
            alt="Store logo"
          />
        </Link>
      </div>

      <div className="middle-section">
        <input className="search-bar" type="text" placeholder="Search" />

        <button
          className="search-button"
          type="button"
          aria-label="Search"
        >
          <img
            className="search-icon"
            src="/images/icons/search-icon.png"
            alt=""
          />
        </button>
      </div>

      <nav className="right-section">
        <Link className="orders-link header-link" to="/orders">
          <span className="orders-text">Orders</span>
        </Link>

        <Link className="cart-link header-link" to="/checkout">
          <img
            className="cart-icon"
            src="/images/icons/cart-icon.png"
            alt=""
          />
          <span className="cart-quantity">{totalQuantity}</span>
          <span className="cart-text">Cart</span>
        </Link>
      </nav>
    </header>
  );
}