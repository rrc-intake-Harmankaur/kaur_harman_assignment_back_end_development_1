export interface PortfolioPerformanceResult {
    initialInvestment: number;
    currentValue: number;
    profitOrLoss: number;
    percentageChange: number;
    performanceSummary: string;
}

/**
 * Calculates the performance of a financial portfolio
 * @param initialInvestment - The original investment amount
 * @param currentValue - The current value of the portfolio
 * @returns Portfolio performance details
 */
export const calculatePortfolioPerformance = (
    initialInvestment: number,
    currentValue: number
): PortfolioPerformanceResult => {

    const profitOrLoss: number = currentValue - initialInvestment;

    const percentageChange: number =
        initialInvestment === 0
            ? 0
            : Math.round((profitOrLoss / initialInvestment) * 100 * 100) / 100;

    const performanceSummary: string =
        percentageChange === 0
            ? `No change. your portfolio is holding steady.`
            : percentageChange >= 30
            ? `Excellent performance! Your investments are doing great.`
            : percentageChange >= 10
            ? `Solid gain. Keep monitoring your investments.`
            : percentageChange >= 0.0001
            ? `Modest gain. Your portfolio is growing slowly.`
            : percentageChange <= -10
            ? `Significant loss. Review your portfolio strategy.`
            : `Minor loss, stay calm and review your options...`;

    return {
        initialInvestment,
        currentValue,
        profitOrLoss,
        percentageChange,
        performanceSummary,
    };
};
