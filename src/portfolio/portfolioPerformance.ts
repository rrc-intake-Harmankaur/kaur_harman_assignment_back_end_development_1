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
        profitOrLoss > 0
            ? `The portfolio gained $${profitOrLoss}.`
            : profitOrLoss < 0
            ? `The portfolio lost $${Math.abs(profitOrLoss)}.`
            : `The portfolio value did not change.`;

    return {
        initialInvestment,
        currentValue,
        profitOrLoss,
        percentageChange,
        performanceSummary,
    };
};
