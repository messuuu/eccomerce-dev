import axios from "axios";
import { useState } from "react";
import { formatMoney } from "../../utils/money";

export function ProductsGrid({ products = [], loadCart }) {
  const [quantities, setQuantities] = useState({});

  return (
    <div className="products-grid">
      {products.map((product) => {
        const imageSrc = product.image
          ? product.image.startsWith("/")
            ? product.image
            : `/${product.image}`
          : "";

        const stars = product.rating?.stars ?? 0;
        const ratingCount = product.rating?.count ?? 0;
        const ratingImage = `/images/ratings/rating-${Math.round(
          stars * 10
        )}.png`;

        return (
          <div className="product-container" key={product.id}>
            <div className="product-image-container">
              <img
                className="product-image"
                src={imageSrc}
                alt={product.name ?? "Product"}
              />
            </div>

            <div className="product-name limit-text-to-2-lines">
              {product.name}
            </div>

            <div className="product-rating-container">
              {stars > 0 && (
                <img
                  className="product-rating-stars"
                  src={ratingImage}
                  alt={`Rated ${stars} out of 5`}
                />
              )}
              <div className="product-rating-count link-primary">
                {ratingCount}
              </div>
            </div>

            <div className="product-price">
              {formatMoney(product.priceCents)}
            </div>

            <div className="product-quantity-container">
              <select
                aria-label={`Quantity for ${product.name}`}
                value={quantities[product.id] ?? 1}
                onChange={(event) =>
                  setQuantities((current) => ({
                    ...current,
                    [product.id]: Number(event.target.value),
                  }))
                }
              >
                {Array.from({ length: 10 }, (_, index) => (
                  <option key={index + 1} value={index + 1}>
                    {index + 1}
                  </option>
                ))}
              </select>
            </div>

            <div className="product-spacer" />

            <div className="added-to-cart">
              <img src="/images/icons/checkmark.png" alt="" />
              Added
            </div>

            <button
              className="add-to-cart-button button-primary"
              type="button"
              onClick={async () => {
                try {
                  await axios.post("/api/cart-items", {
                    productId: product.id,
                    quantity: quantities[product.id] ?? 1,
                  });

                  await loadCart?.();
                } catch (error) {
                  console.error("Could not add product to cart:", error);
                }
              }}
            >
              Add to Cart
            </button>
          </div>
        );
      })}
    </div>
  );
}