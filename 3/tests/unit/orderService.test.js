
const { createOrder, updateStatus } = require("../../src/orderService");

test("Order created with NEW status", () => {
  const order = createOrder({
    items: [{ price: 50, quantity: 2 }],
    customer: { email: "test@test.com" }
  });
  expect(order.status).toBe("NEW");
});

test("Status update works", () => {
  const order = createOrder({
    items: [{ price: 10, quantity: 1 }],
    customer: { email: "test@test.com" }
  });
  const updated = updateStatus(order, "SHIPPED");
  expect(updated.status).toBe("SHIPPED");
});

test("Invalid status throws error", () => {
  const order = createOrder({
    items: [{ price: 10, quantity: 1 }],
    customer: { email: "test@test.com" }
  });
  expect(() => updateStatus(order, "INVALID")).toThrow();
});
