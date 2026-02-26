
function validateOrder(order) {
  if (!order) throw new Error("Order is required");
  if (!order.items || order.items.length === 0)
    throw new Error("Order must contain at least one item");

  order.items.forEach(item => {
    if (item.price <= 0) throw new Error("Item price must be positive");
    if (item.quantity <= 0) throw new Error("Item quantity must be positive");
  });

  if (!order.customer || !order.customer.email)
    throw new Error("Customer email is required");

  return true;
}

module.exports = { validateOrder };
