import axios from "axios";
import { useState } from "react";
import { formatMoney } from "../../utils/money";
import { DeliveryOptions } from "./DeliveryOptions";

export function OrderSummary({
  cart = [],
  deliveryOptions = [],
  selectedOptions = {},
  selectDeliveryOption,
  onCartUpdated,
}) {
  const [updatingProductId, setUpdatingProductId] = useState(null);
  const [deletingProductId, setDeletingProductId] = useState(null);

  async function updateQuantity(productId, quantity) {
    try {
      setUpdatingProductId(productId);

      await axios.put(`/api/cart-items/${productId}`, { quantity });
      await onCartUpdated?.();
    } catch (error) {
      console.error("Could not update cart quantity:", error);
    } finally {
      setUpdatingProductId(null);
    }
  }

  async function deleteCartItem(productId) {
    try {
      setDeletingProductId(productId);

      await axios.delete(`/api/cart-items/${productId}`);
      await onCartUpdated?.();
    } catch (error) {
      console.error("Could not delete cart item:", error);
    } finally {
      setDeletingProductId(null);
    }
  }

  const items = cart.map((cartItem, index) => {
    const product = cartItem.product ?? cartItem;

    return {
      key: String(cartItem.id ?? cartItem.productId ?? product.id ?? index),
      productId: cartItem.productId ?? product.id,
      cartItem,
      product,
      quantity: Number(cartItem.quantity ?? 1),
    };
  });

  return (
    <div className="order-summary">
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        items.map(({ key, productId, cartItem, product, quantity }) => {
          const imageSrc = product.image
            ? product.image.startsWith("/")
              ? product.image
              : `/${product.image}`
            : "";

          const selectedId =
            selectedOptions[key] ??
            String(cartItem.deliveryOptionId ?? deliveryOptions[0]?.id ?? "");

          const selectedOption = deliveryOptions.find(
            (option) => String(option.id) === String(selectedId)
          );

          const isUpdating = updatingProductId === productId;
          const isDeleting = deletingProductId === productId;

          return (
            <section className="cart-item-container" key={key}>
              <div className="delivery-date">
                {selectedOption
                  ? `Delivery in ${selectedOption.deliveryDays} days`
                  : "Choose a delivery option"}
              </div>

              <div className="cart-item-details-grid">
                <img
                  className="product-image"
                  src={imageSrc}
                  alt={product.name ?? "Product"}
                />

                <div className="cart-item-details">
                  <div className="product-name">{product.name}</div>

                  <div className="product-price">
                    {formatMoney(product.priceCents)}
                  </div>

                  <label className="product-quantity">
                    Quantity:{" "}
                    <select
                      value={quantity}
                      disabled={isUpdating || isDeleting}
                      onChange={(event) =>
                        updateQuantity(productId, Number(event.target.value))
                      }
                    >
                      {Array.from({ length: 10 }, (_, index) => (
                        <option key={index + 1} value={index + 1}>
                          {index + 1}
                        </option>
                      ))}
                    </select>
                  </label>

                  <button
                    className="delete-quantity-link link-primary"
                    type="button"
                    disabled={isUpdating || isDeleting}
                    onClick={() => deleteCartItem(productId)}
                  >
                    {isDeleting ? "Removing..." : "Delete"}
                  </button>
                </div>

                <DeliveryOptions
                  deliveryOptions={deliveryOptions}
                  itemKey={key}
                  productId={productId}
                  selectedId={selectedId}
                  selectDeliveryOption={selectDeliveryOption}
                  onCartUpdated={onCartUpdated}
                />
              </div>
            </section>
          );
        })
      )}
    </div>
  );
}