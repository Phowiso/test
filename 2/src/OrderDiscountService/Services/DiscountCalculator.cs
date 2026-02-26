using System;

namespace OrderDiscountService.Services
{
    public class DiscountCalculator
    {
        public decimal CalculateTotal(decimal price, int quantity)
        {
            if (price < 0)
                throw new ArgumentException("Price cannot be negative");

            if (quantity <= 0)
                throw new ArgumentException("Quantity must be greater than zero");

            return price * quantity;
        }

        public decimal ApplyDiscount(decimal totalAmount)
        {
            if (totalAmount < 0)
                throw new ArgumentException("Total amount cannot be negative");

            if (totalAmount >= 1000)
                return totalAmount * 0.9m;

            if (totalAmount >= 500)
                return totalAmount * 0.95m;

            return totalAmount;
        }

        public decimal CalculateFinalAmount(decimal price, int quantity)
        {
            var total = CalculateTotal(price, quantity);
            return ApplyDiscount(total);
        }
    }
}
