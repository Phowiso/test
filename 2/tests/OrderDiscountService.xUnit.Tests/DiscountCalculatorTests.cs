using System;
using Xunit;
using OrderDiscountService.Services;

namespace OrderDiscountService.xUnit.Tests
{
    public class DiscountCalculatorTests
    {
        private readonly DiscountCalculator _calculator = new();

        [Theory]
        [InlineData(100, 2, 200)]
        [InlineData(50, 10, 500)]
        public void CalculateTotal_ValidInputs_ReturnsCorrectTotal(decimal price, int quantity, decimal expected)
        {
            var result = _calculator.CalculateTotal(price, quantity);
            Assert.Equal(expected, result);
        }

        [Fact]
        public void ApplyDiscount_500Amount_Applies5Percent()
        {
            var result = _calculator.ApplyDiscount(500);
            Assert.Equal(475, result);
        }

        [Fact]
        public void ApplyDiscount_1000Amount_Applies10Percent()
        {
            var result = _calculator.ApplyDiscount(1000);
            Assert.Equal(900, result);
        }

        [Fact]
        public void CalculateTotal_NegativePrice_ThrowsException()
        {
            Assert.Throws<ArgumentException>(() => _calculator.CalculateTotal(-10, 1));
        }

        [Fact]
        public void CalculateFinalAmount_FullScenario_ReturnsDiscountedAmount()
        {
            var result = _calculator.CalculateFinalAmount(200, 3);
            Assert.Equal(570, result);
        }
    }
}
