
const { calculateSubtotal, calculateDelivery } = require("../../src/priceCalculator");

test("Subtotal calculation correct", () => {
  const items = [{ price: 10, quantity: 2 }];
  expect(calculateSubtotal(items)).toBe(20);
});

test("Free delivery over 100", () => {
  expect(calculateDelivery(150)).toBe(0);
});

test("Delivery fee under 100", () => {
  expect(calculateDelivery(50)).toBe(10);
});
