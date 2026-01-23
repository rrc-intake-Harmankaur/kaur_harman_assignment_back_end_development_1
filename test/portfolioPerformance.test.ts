import { calculatePortfolioPerformance } from "../src/portfolio/portfolioPerformance";

describe("calculatePortfolioPerformance", () => {
    it("should calculate profit correctly when portfolio gains value", () => {
        // Arrange
        const initialInvestment = 10000;
        const currentValue = 12000;

        // Act
        const result = calculatePortfolioPerformance(initialInvestment, currentValue);

        // Assert
        expect(result.initialInvestment).toBe(10000);
        expect(result.currentValue).toBe(12000);
        expect(result.profitOrLoss).toBe(2000);
        expect(result.percentageChange).toBeCloseTo(20);
        expect(result.performanceSummary).toContain("gained");
    });

    it("should calculate loss correctly when portfolio loses value", () => {
        // Arrange
        const initialInvestment = 10000;
        const currentValue = 8000;

        // Act
        const result = calculatePortfolioPerformance(initialInvestment, currentValue);

        // Assert
        expect(result.profitOrLoss).toBe(-2000);
        expect(result.percentageChange).toBeCloseTo(-20);
        expect(result.performanceSummary).toContain("lost");
    });

    it("should handle no change in portfolio value", () => {
        // Arrange
        const initialInvestment = 10000;
        const currentValue = 10000;

        // Act
        const result = calculatePortfolioPerformance(initialInvestment, currentValue);

        // Assert
        expect(result.profitOrLoss).toBe(0);
        expect(result.percentageChange).toBeCloseTo(0);
        expect(result.performanceSummary).toContain("did not change");
    });
});
