
const { validateOrder } = require("./validators");
const { calculateSubtotal, calculateDelivery } = require("./priceCalculator");
const { applyDiscount } = require("./discountService");

function createOrder(orderData) {
  validateOrder(orderData);

  const subtotal = calculateSubtotal(orderData.items);
  const discounted = applyDiscount(subtotal, orderData.discountCode);
  const delivery = calculateDelivery(discounted);

  return {
    ...orderData,
    subtotal,
    total: discounted + delivery,
    delivery,
    status: "NEW"
  };
}

function updateStatus(order, status) {
  const allowed = ["NEW", "PROCESSING", "SHIPPED", "DELIVERED"];
  if (!allowed.includes(status)) {
    throw new Error("Invalid status");
  }
  order.status = status;
  return order;
}

module.exports = { createOrder, updateStatus };
