import axios from "axios";
import { useEffect, useState } from "react";
import { Route, Routes } from "react-router";

import { HomePage } from "./pages/homee/HomePage";
import { CheckoutPage } from "./pages/checkout/CheckOut";
import { OrdersPage } from "./pages/orders/OrdersPage";
import { Tracking } from "./pages/Tracking";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);

  async function loadCart() {
    try {
      const response = await axios.get("/api/cart-items?expand=product");
      const data = response.data;
      const cartItems = Array.isArray(data)
        ? data
        : data?.cartItems ?? data?.cart ?? [];

      setCart(cartItems);
    } catch (error) {
      console.error("Could not load cart items:", error);
    }
  }

  useEffect(() => {
    loadCart();
  }, []);

  return (
    <Routes>
      <Route
        path="/"
        element={<HomePage cart={cart} loadCart={loadCart} />}
      />
      <Route
        path="/checkout"
        element={<CheckoutPage cart={cart} loadCart={loadCart} />}
      />
      <Route path="/orders" element={<OrdersPage cart={cart} />} />
      <Route path="/tracking" element={<Tracking cart={cart} />} />
      <Route path="*" element={<h1>Page not found</h1>} />
    </Routes>
  );
}

export default App;