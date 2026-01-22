import { calculatePortfolioPerformance } from "../src/portfolio/portfolioPerformance";

describe("calculatePortfolioPerformance", () => {
  it("should calculate profit correctly", () => {
    // Arrange
    const initialInvestment = 10000;
    const currentValue = 12000;

    // Act
    const result = calculatePortfolioPerformance(initialInvestment, currentValue);

    // Assert
    expect(result.initialInvestment).toBe(10000);
    expect(result.currentValue).toBe(12000);
    expect(result.profitOrLoss).toBe(2000);
    expect(result.percentageChange).toBe(20);
  });

  it("should calculate loss correctly", () => {
    // Arrange
    const initialInvestment = 10000;
    const currentValue = 8000;

    // Act
    const result = calculatePortfolioPerformance(initialInvestment, currentValue);

    // Assert
    expect(result.profitOrLoss).toBe(-2000);
    expect(result.percentageChange).toBe(-20);
  });

  it("should handle no change correctly", () => {
    // Arrange
    const initialInvestment = 10000;
    const currentValue = 10000;

    // Act
    const result = calculatePortfolioPerformance(initialInvestment, currentValue);

    // Assert
    expect(result.profitOrLoss).toBe(0);
    expect(result.percentageChange).toBe(0);
    expect(String(result.performanceSummary).toLowerCase()).toContain("did not change");
  });
});
