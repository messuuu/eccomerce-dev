import axios from "axios";
import { formatMoney } from "../../utils/money";

export function DeliveryOptions({
  deliveryOptions = [],
  itemKey,
  productId,
  selectedId = "",
  selectDeliveryOption,
  onCartUpdated,
}) {
  async function updateDeliveryOption(optionId) {
    selectDeliveryOption?.(itemKey, optionId);

    try {
      await axios.put(`/api/cart-items/${productId}`, {
        deliveryOptionId: String(optionId),
      });

      await onCartUpdated?.();
    } catch (error) {
      console.error("Could not update delivery option:", error);
    }
  }

  return (
    <div className="delivery-options">
      <div className="delivery-options-title">
        Choose a delivery option:
      </div>

      {deliveryOptions.map((option) => (
        <label className="delivery-option" key={option.id}>
          <input
            type="radio"
            className="delivery-option-input"
            name={`delivery-${itemKey}`}
            checked={String(selectedId) === String(option.id)}
            onChange={() => updateDeliveryOption(option.id)}
          />

          <span>
            <span className="delivery-option-date">
              Delivery in {option.deliveryDays} days
            </span>

            <span className="delivery-option-price">
              {Number(option.priceCents) === 0
                ? "FREE Shipping"
                : `${formatMoney(option.priceCents)} - Shipping`}
            </span>
          </span>
        </label>
      ))}
    </div>
  );
}