import axios from "axios";
import { useEffect, useState } from "react";

import { Header } from "../components/Header";
import { ProductsGrid } from "./homee/productsGrid";
import "./homee/HomePage.css";

export function HomePage({ cart = [], loadCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await axios.get("/api/products");
        const data = response.data;
        const productList = Array.isArray(data) ? data : data?.products;

        if (!Array.isArray(productList)) {
          throw new Error("The products API did not return an array.");
        }

        setProducts(productList);
      } catch (requestError) {
        console.error("Could not load products:", requestError);
        setError("Could not load products. Check that the backend is running.");
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  return (
    <>
      <title>E-COM</title>

      <Header cart={cart} />

      <main className="home-page">
        {loading && <p>Loading products...</p>}
        {error && <p className="error-message">{error}</p>}
        {!loading && !error && (
          <ProductsGrid products={products} loadCart={loadCart} />
        )}
      </main>
    </>
  );
}