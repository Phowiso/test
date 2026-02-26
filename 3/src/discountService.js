
function applyDiscount(subtotal, discountCode) {
  if (!discountCode) return subtotal;

  if (discountCode === "SALE10") {
    return subtotal * 0.9;
  }

  if (discountCode === "SALE20" && subtotal >= 200) {
    return subtotal * 0.8;
  }

  return subtotal;
}

module.exports = { applyDiscount };
