// @vitest-environment jsdom

import axios from "axios";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { ProductsGrid } from "./productsGrid";

vi.mock("axios", () => ({
  default: {
    post: vi.fn(),
  },
}));

describe("ProductsGrid", () => {
  let product;
  const loadCart = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();

    product = {
      id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      image: "images/products/athletic-cotton-socks-6-pairs.jpg",
      name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
      rating: {
        stars: 4.5,
        count: 87,
      },
      priceCents: 1090,
      keywords: ["socks", "sports", "apparel"],
    };

    axios.post.mockResolvedValue({ data: {} });
  });

  it("displays the product details", () => {
    render(<ProductsGrid products={[product]} />);

    expect(screen.getByText(product.name)).toBeTruthy();
    expect(screen.getByText("87")).toBeTruthy();
    expect(screen.getByText("$10.90")).toBeTruthy();
  });

  it("adds the product to the cart", async () => {
    render(<ProductsGrid products={[product]} loadCart={loadCart} />);

    fireEvent.click(
      screen.getByRole("button", { name: /add to cart/i })
    );

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalledWith("/api/cart-items", {
        productId: product.id,
        quantity: 1,
      });
      expect(loadCart).toHaveBeenCalledTimes(1);
    });
  });
});