import type { FinancialState, ResilienceMetrics, ResilienceGrade } from './types';

/**
 * Clamps a number between min and max.
 */
function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Calculates the emergency runway in days.
 * @param cash - Available cash on hand.
 * @param monthlyExpenses - Total monthly expenditure.
 * @returns Number of days the cash buffer can sustain expenses.
 */
export function calculateEmergencyRunway(cash: number, monthlyExpenses: number): number {
  if (monthlyExpenses <= 0) return 999;
  const dailyBurn = monthlyExpenses / 30;
  return Math.floor(cash / dailyBurn);
}

/**
 * Determines resilience grade from a 0–100 score.
 */
function resolveGrade(score: number): ResilienceGrade {
  if (score >= 80) return 'EXCELLENT';
  if (score >= 60) return 'STABLE';
  if (score >= 35) return 'VULNERABLE';
  return 'CRITICAL';
}

/**
 * Calculates comprehensive financial resilience metrics.
 *
 * Uses a weighted multi-factor algorithm:
 * - Runway Index (40%): Logarithmic scale of emergency buffer days.
 * - Debt Stress Index (30%): Inverse of debt-to-annual-income ratio.
 * - Cash-Flow Margin (20%): Net savings rate.
 * - Liquidity Buffer (10%): Liquid savings relative to monthly expenses.
 *
 * @param state - Current financial state snapshot.
 * @returns ResilienceMetrics with score, grade, and component breakdowns.
 */
export function calculateResilienceMetrics(state: FinancialState): ResilienceMetrics {
  const runwayDays = calculateEmergencyRunway(state.cash, state.monthlyExpense);

  const netMonthly = state.monthlyIncome - state.monthlyExpense;
  const debtToIncomeRatio = state.monthlyIncome > 0
    ? state.totalDebt / (state.monthlyIncome * 12)
    : state.totalDebt > 0 ? 1 : 0;
  const savingsRate = state.monthlyIncome > 0
    ? netMonthly / state.monthlyIncome
    : 0;
  const liquidityRatio = state.monthlyExpense > 0
    ? state.liquidSavings / state.monthlyExpense
    : 0;

  // Runway Index: log scale, 90+ days = 100 points
  const runwayScore = clamp(
    runwayDays >= 90 ? 100
      : runwayDays >= 60 ? 80 + ((runwayDays - 60) / 30) * 20
        : runwayDays >= 30 ? 50 + ((runwayDays - 30) / 30) * 30
          : runwayDays >= 14 ? 20 + ((runwayDays - 14) / 16) * 30
            : (runwayDays / 14) * 20,
    0, 100
  );

  // Debt Stress Index: 0 debt = 100, high debt = 0
  const debtScore = clamp((1 - debtToIncomeRatio) * 100, 0, 100);

  // Cash-Flow Margin: net savings rate mapped to 0–100
  const cashflowScore = clamp(savingsRate * 200, 0, 100);

  // Liquidity Buffer: 3+ months expenses = 100
  const liquidityScore = clamp((liquidityRatio / 3) * 100, 0, 100);

  // Weighted composite
  const score = Math.round(
    runwayScore * 0.40 +
    debtScore * 0.30 +
    cashflowScore * 0.20 +
    liquidityScore * 0.10
  );

  return {
    score: clamp(score, 0, 100),
    grade: resolveGrade(clamp(score, 0, 100)),
    runwayDays,
    debtToIncomeRatio: Math.round(debtToIncomeRatio * 1000) / 10,
    savingsRate: Math.round(savingsRate * 1000) / 10,
    discretionarySurplus: netMonthly,
  };
}
