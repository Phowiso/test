using System;
using NUnit.Framework;
using OrderDiscountService.Services;

namespace OrderDiscountService.NUnit.Tests
{
    public class DiscountCalculatorTests
    {
        private DiscountCalculator _calculator;

        [SetUp]
        public void Setup()
        {
            _calculator = new DiscountCalculator();
        }

        [TestCase(100, 2, 200)]
        [TestCase(50, 10, 500)]
        public void CalculateTotal_ValidInputs_ReturnsCorrectTotal(decimal price, int quantity, decimal expected)
        {
            var result = _calculator.CalculateTotal(price, quantity);
            Assert.AreEqual(expected, result);
        }

        [Test]
        public void ApplyDiscount_500Amount_Applies5Percent()
        {
            var result = _calculator.ApplyDiscount(500);
            Assert.AreEqual(475, result);
        }

        [Test]
        public void ApplyDiscount_1000Amount_Applies10Percent()
        {
            var result = _calculator.ApplyDiscount(1000);
            Assert.AreEqual(900, result);
        }

        [Test]
        public void CalculateTotal_NegativePrice_ThrowsException()
        {
            Assert.Throws<ArgumentException>(() => _calculator.CalculateTotal(-10, 1));
        }

        [Test]
        public void CalculateFinalAmount_FullScenario_ReturnsDiscountedAmount()
        {
            var result = _calculator.CalculateFinalAmount(200, 3);
            Assert.AreEqual(570, result);
        }
    }
}
