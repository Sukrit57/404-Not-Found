import type { FinancialState, SimulationResult } from '../finance/types';
import { calculateResilienceMetrics } from '../finance/resilience';

/**
 * Deep-clones a FinancialState (immutable pattern).
 */
function cloneState(s: FinancialState): FinancialState {
  return { ...s };
}

/**
 * Formats a number as Rs. currency string.
 */
function formatRs(n: number): string {
  return `Rs. ${Math.abs(Math.round(n)).toLocaleString()}`;
}

/**
 * Simulates the impact of a single large expense on the current financial state.
 *
 * Performs non-mutating state transformation:
 * - Subtracts expense from cash.
 * - Recomputes all resilience metrics.
 * - Classifies status as SAFE / WARNING / CRITICAL.
 * - Generates natural-language consequence vectors.
 *
 * @param currentState - Immutable snapshot of current finances.
 * @param expenseAmount - The expense to simulate (must be positive).
 * @returns Full SimulationResult with before/after comparison.
 */
export function simulateExpenseImpact(
  currentState: FinancialState,
  expenseAmount: number
): SimulationResult {
  const baseState = cloneState(currentState);
  const simulatedState = cloneState(currentState);
  simulatedState.cash = Math.max(0, simulatedState.cash - expenseAmount);

  const baseMetrics = calculateResilienceMetrics(baseState);
  const simulatedMetrics = calculateResilienceMetrics(simulatedState);

  const resilienceDelta = simulatedMetrics.score - baseMetrics.score;
  const runwayDeltaDays = simulatedMetrics.runwayDays - baseMetrics.runwayDays;

  // Status classification based on score drop magnitude and absolute impact
  let status: SimulationResult['status'] = 'SAFE';
  const scoreDrop = Math.abs(resilienceDelta);
  if (scoreDrop > 15 || simulatedMetrics.runwayDays < 7) {
    status = 'CRITICAL';
  } else if (scoreDrop > 5 || simulatedMetrics.runwayDays < 14) {
    status = 'WARNING';
  }

  // Consequence vector
  const consequences: string[] = [];
  consequences.push(
    `Cash reduces from ${formatRs(baseState.cash)} to ${formatRs(simulatedState.cash)}`
  );

  if (runwayDeltaDays !== 0) {
    const from = baseMetrics.runwayDays;
    const to = simulatedMetrics.runwayDays;
    consequences.push(
      `Emergency buffer drops from ${from} to ${to} days`
    );
  }

  if (resilienceDelta !== 0) {
    consequences.push(
      `Resilience score changes from ${baseMetrics.score} to ${simulatedMetrics.score} (${resilienceDelta > 0 ? '+' : ''}${resilienceDelta})`
    );
  }

  if (status === 'CRITICAL') {
    consequences.push('⚠ Financial position enters critical territory — immediate risk of insolvency');
  } else if (status === 'WARNING') {
    consequences.push('⚠ Financial position weakened — review discretionary spending');
  }

  if (simulatedState.cash <= 0) {
    consequences.push('⚠ Cash fully depleted — will need to draw from liquid savings or incur debt');
  }

  return {
    baseState,
    simulatedState,
    baseMetrics,
    simulatedMetrics,
    resilienceDelta,
    runwayDeltaDays,
    status,
    consequenceVector: consequences,
  };
}
