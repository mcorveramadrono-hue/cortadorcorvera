import { describe, it, expect } from "vitest";
import { baseShippingCost } from "./shipping";

describe("gastos de envío", () => {
  it("los sobres pagan 5 € de envío", () => {
    // 3 sobres de 90 g, sin promoción de envío gratis
    expect(baseShippingCost(3 * 0.09, false)).toBe(5);
    // 20 sobres (máximo por pedido)
    expect(baseShippingCost(20 * 0.09, false)).toBe(5);
  });
});
