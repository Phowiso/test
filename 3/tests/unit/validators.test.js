
const { validateOrder } = require("../../src/validators");

test("Valid order passes validation", () => {
  expect(validateOrder({
    items: [{ price: 10, quantity: 1 }],
    customer: { email: "test@test.com" }
  })).toBe(true);
});

test("Order without items throws error", () => {
  expect(() => validateOrder({
    items: [],
    customer: { email: "test@test.com" }
  })).toThrow();
});

test("Negative price throws error", () => {
  expect(() => validateOrder({
    items: [{ price: -1, quantity: 1 }],
    customer: { email: "test@test.com" }
  })).toThrow();
});

test("Zero quantity throws error", () => {
  expect(() => validateOrder({
    items: [{ price: 10, quantity: 0 }],
    customer: { email: "test@test.com" }
  })).toThrow();
});
