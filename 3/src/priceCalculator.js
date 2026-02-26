
function calculateSubtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function calculateDelivery(subtotal) {
  if (subtotal >= 100) return 0;
  return 10;
}

module.exports = { calculateSubtotal, calculateDelivery };
