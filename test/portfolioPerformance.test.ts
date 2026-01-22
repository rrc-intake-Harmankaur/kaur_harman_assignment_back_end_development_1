import { calculatePortfolioPerformance } from "../src/portfolio/portfolioPerformance";

describe("calculatePortfolioPerformance", () => {
    it("should calculate profit correctly when portfolio gains value", () => {
        const result = calculatePortfolioPerformance(10000, 12000);

        expect(result.initialInvestment).toBe(10000);
        expect(result.currentValue).toBe(12000);
        expect(result.profitOrLoss).toBe(2000);
        expect(result.percentageChange).toBeCloseTo(20);
        expect(result.performanceSummary).toContain("gained");
    });

    it("should calculate loss correctly when portfolio loses value", () => {
        const result = calculatePortfolioPerformance(10000, 8000);

        expect(result.profitOrLoss).toBe(-2000);
        expect(result.percentageChange).toBeCloseTo(-20);
        expect(result.performanceSummary).toContain("lost");
    });

    it("should handle no change in portfolio value", () => {
        const result = calculatePortfolioPerformance(10000, 10000);

        expect(result.profitOrLoss).toBe(0);
        expect(result.percentageChange).toBeCloseTo(0);
        expect(result.performanceSummary).toContain("did not change");
    });
});
