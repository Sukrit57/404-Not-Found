import type { FinancialState } from '../finance/types';

export interface FutureProjection {
  today: number;
  m3: number;
  m6: number;
  m12: number;
}

/**
 * Projects financial future across multiple time horizons.
 *
 * Evaluates net monthly velocity and projects cash curves:
 * - Linear projection based on surplus.
 * - 8% annual compounding on liquid savings component.
 *
 * @param state - Current financial state snapshot.
 * @param monthlySavingsDelta - Optional adjustment to monthly savings (positive = save more).
 * @returns FutureProjection with cash at today, 3, 6, and 12 months.
 */
export function projectFinancialFuture(
  state: FinancialState,
  monthlySavingsDelta: number = 0
): FutureProjection {
  const netMonthly = (state.monthlyIncome - state.monthlyExpense) + monthlySavingsDelta;
  const monthlyRate = 0.08 / 12; // 8% annual compounding

  // Separate liquid portion for compound interest
  const liquidBase = Math.min(state.cash, state.liquidSavings);
  const cashBase = Math.max(0, state.cash - liquidBase);

  function project(months: number): number {
    // Compound interest on liquid portion
    const compoundGrowth = liquidBase * Math.pow(1 + monthlyRate, months);

    // Total = compound liquid + remaining cash + linear surplus accumulation
    const projected = compoundGrowth + cashBase + (netMonthly * months);
    return Math.round(Math.max(0, projected));
  }

  return {
    today: state.cash,
    m3: project(3),
    m6: project(6),
    m12: project(12),
  };
}
