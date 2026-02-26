
const { createOrder } = require("../../src/orderService");

test("Full order flow with discount", () => {
  const order = createOrder({
    items: [{ price: 100, quantity: 2 }],
    customer: { email: "test@test.com" },
    discountCode: "SALE10"
  });

  expect(order.total).toBeGreaterThan(0);
});

test("Order fails validation in flow", () => {
  expect(() => createOrder({
    items: [],
    customer: { email: "test@test.com" }
  })).toThrow();
});
