import type { BusinessFinancialState } from './types';

export interface BusinessHealthResult {
  healthScore: number;
  riskFlags: string[];
}

export interface GreenInvestmentResult {
  paybackMonths: number;
  resilienceImpact: number;
  roi: number;
}

/**
 * Calculates business health score and identifies risk flags.
 *
 * Factors:
 * - Profit margin (30%)
 * - Cash runway (25%)
 * - Customer concentration risk (25%)
 * - Debt health (20%)
 *
 * @param bizState - Business financial state snapshot.
 * @returns Health score (0–100) and array of identified risk flags.
 */
export function calculateBusinessHealth(bizState: BusinessFinancialState): BusinessHealthResult {
  const riskFlags: string[] = [];
  let score = 0;

  // Profit margin (30%)
  const profitMargin = bizState.monthlyRevenue > 0
    ? (bizState.monthlyRevenue - bizState.monthlyOperatingCosts) / bizState.monthlyRevenue
    : 0;
  const marginScore = Math.min(100, profitMargin * 200);
  score += marginScore * 0.30;

  if (profitMargin < 0.1) {
    riskFlags.push(`Profit margin critically low at ${Math.round(profitMargin * 100)}%`);
  }

  // Cash runway (25%)
  const dailyBurn = bizState.monthlyOperatingCosts / 30;
  const runwayDays = dailyBurn > 0 ? Math.floor(bizState.cash / dailyBurn) : 999;
  const runwayScore = Math.min(100, (runwayDays / 90) * 100);
  score += runwayScore * 0.25;

  if (runwayDays < 30) {
    riskFlags.push(`Cash runway only ${runwayDays} days — below 30-day safety threshold`);
  }

  // Customer concentration (25%)
  const concentrationScore = bizState.topCustomerRevenuePercentage > 50
    ? 20
    : bizState.topCustomerRevenuePercentage > 30
      ? 50
      : 80;
  score += concentrationScore * 0.25;

  if (bizState.topCustomerRevenuePercentage > 50) {
    riskFlags.push(
      `Critical concentration: top customer represents ${bizState.topCustomerRevenuePercentage}% of revenue`
    );
  } else if (bizState.topCustomerRevenuePercentage > 30) {
    riskFlags.push(
      `Moderate concentration: top customer represents ${bizState.topCustomerRevenuePercentage}% of revenue`
    );
  }

  // Debt health (20%)
  const debtRatio = bizState.monthlyIncome > 0
    ? bizState.totalDebt / (bizState.monthlyIncome * 12)
    : 0;
  const debtScore = Math.max(0, (1 - debtRatio) * 100);
  score += debtScore * 0.20;

  if (debtRatio > 0.5) {
    riskFlags.push(`Debt-to-income ratio at ${Math.round(debtRatio * 100)}% — above healthy threshold`);
  }

  return {
    healthScore: Math.round(Math.min(100, Math.max(0, score))),
    riskFlags,
  };
}

/**
 * Simulates return on a green/sustainability investment.
 *
 * @param bizState - Current business state.
 * @param investmentCost - Upfront capital cost of the investment.
 * @param monthlyEnergySavings - Projected monthly energy cost reduction.
 * @returns Payback period, resilience impact, and ROI.
 */
export function simulateGreenInvestment(
  bizState: BusinessFinancialState,
  investmentCost: number,
  monthlyEnergySavings: number
): GreenInvestmentResult {
  const paybackMonths = monthlyEnergySavings > 0
    ? Math.ceil(investmentCost / monthlyEnergySavings)
    : 999;

  // Annual ROI
  const annualSavings = monthlyEnergySavings * 12;
  const roi = investmentCost > 0
    ? Math.round((annualSavings / investmentCost) * 100)
    : 0;

  // Resilience impact: reduced operating costs improve margin
  const currentMargin = bizState.monthlyRevenue > 0
    ? (bizState.monthlyRevenue - bizState.monthlyOperatingCosts) / bizState.monthlyRevenue
    : 0;
  const newMargin = bizState.monthlyRevenue > 0
    ? (bizState.monthlyRevenue - bizState.monthlyOperatingCosts + monthlyEnergySavings) / bizState.monthlyRevenue
    : 0;
  const resilienceImpact = Math.round((newMargin - currentMargin) * 100);

  return {
    paybackMonths,
    resilienceImpact,
    roi,
  };
}
